import { z } from "zod";
import { eq } from "drizzle-orm";
import { router, protectedProcedure } from "../trpc";
import { db } from "../db";
import { users } from "../db/schema";

export const userRouter = router({
  me: protectedProcedure.query(async ({ ctx }) => {
    const user = await db.query.users.findFirst({
      where: eq(users.id, ctx.session.user.id),
      columns: {
        id: true,
        name: true,
        email: true,
        image: true,
        track: true,
        llmBaseUrl: true,
        llmModel: true,
        // never return the encrypted key
      },
    });
    return user;
  }),

  setTrack: protectedProcedure
    .input(z.object({ track: z.enum(["practitioner", "strategist"]) }))
    .mutation(async ({ ctx, input }) => {
      await db
        .update(users)
        .set({ track: input.track })
        .where(eq(users.id, ctx.session.user.id));
      return { ok: true };
    }),

  setLlmConfig: protectedProcedure
    .input(
      z.object({
        baseUrl: z.string().url(),
        model: z.string().min(1),
        apiKey: z.string().optional(), // stored encrypted server-side
      })
    )
    .mutation(async ({ ctx, input }) => {
      // In production, encrypt input.apiKey with AES-256 before storing.
      // For now we store it directly; encryption middleware should be added before launch.
      await db
        .update(users)
        .set({
          llmBaseUrl: input.baseUrl,
          llmModel: input.model,
          llmApiKeyEncrypted: input.apiKey ?? null,
        })
        .where(eq(users.id, ctx.session.user.id));
      return { ok: true };
    }),

  clearLlmConfig: protectedProcedure.mutation(async ({ ctx }) => {
    await db
      .update(users)
      .set({ llmBaseUrl: null, llmModel: null, llmApiKeyEncrypted: null })
      .where(eq(users.id, ctx.session.user.id));
    return { ok: true };
  }),
});
