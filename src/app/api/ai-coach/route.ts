import { auth } from "@/server/auth";
import { db } from "@/server/db";
import { users } from "@/server/db/schema";
import { eq } from "drizzle-orm";
import {
  streamCoachMessage,
  validateCoachResponse,
  type CoachContext,
  type LLMConfig,
} from "@/lib/llm/provider";
import { getFallbackHint } from "@/lib/llm/fallback";
import { z } from "zod";

const requestSchema = z.object({
  messages: z.array(
    z.object({
      role: z.enum(["user", "assistant"]),
      content: z.string(),
    })
  ),
  context: z.object({
    moduleName: z.string(),
    activityName: z.string(),
    track: z.enum(["practitioner", "strategist"]),
    designStateSummary: z.string(),
    validationErrors: z.array(z.string()),
  }),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return new Response("Unauthorized", { status: 401 });
  }

  const body = await req.json();
  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return new Response("Invalid request", { status: 400 });
  }

  const { messages, context } = parsed.data;

  // Resolve per-user LLM config
  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
    columns: { llmBaseUrl: true, llmModel: true, llmApiKeyEncrypted: true },
  });

  const userConfig: Partial<LLMConfig> = {};
  if (user?.llmBaseUrl) userConfig.baseUrl = user.llmBaseUrl;
  if (user?.llmModel) userConfig.model = user.llmModel;
  if (user?.llmApiKeyEncrypted) userConfig.apiKey = user.llmApiKeyEncrypted;

  const coachContext: CoachContext = context;

  try {
    const result = await streamCoachMessage(messages, coachContext, userConfig);

    // Stream with output validation applied to the final assembled text
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        let full = "";
        for await (const delta of result.textStream) {
          full += delta;
          controller.enqueue(encoder.encode(delta));
        }
        // If the full response violates the Socratic constraint, send a correction
        const validated = validateCoachResponse(full);
        if (validated !== full) {
          // Replace the streamed content with the fallback
          controller.enqueue(encoder.encode("\n\n" + validated));
        }
        controller.close();
      },
    });

    return new Response(stream, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  } catch {
    // LLM unreachable — return a fallback hint as plain text
    const hint = getFallbackHint({
      moduleId: parseInt(context.moduleName.replace(/\D/g, "")) || 1,
      activityStep: context.activityName,
      validationErrors: context.validationErrors,
    });
    return new Response(hint, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}
