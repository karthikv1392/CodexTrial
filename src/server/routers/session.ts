import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { createId } from "@paralleldrive/cuid2";
import { router, protectedProcedure } from "../trpc";
import { db } from "../db";
import { arenaSessions } from "../db/schema";
import { redis } from "../../lib/redis";
import type { AgentSystemDesign } from "../../types/design";

const REDIS_TTL_SECONDS = 7200; // 2 hours

function redisKey(sessionId: string) {
  return `arena:session:${sessionId}`;
}

export const sessionRouter = router({
  create: protectedProcedure
    .input(
      z.object({
        useCaseId: z.string(),
        track: z.enum(["practitioner", "strategist"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const id = createId();
      const now = new Date().toISOString();

      const design: AgentSystemDesign = {
        schemaVersion: "1.0",
        sessionId: id,
        useCaseId: input.useCaseId,
        track: input.track,
        createdAt: now,
        updatedAt: now,
      };

      await db.insert(arenaSessions).values({
        id,
        userId: ctx.session.user.id,
        useCaseId: input.useCaseId,
        track: input.track,
        currentStep: 1,
        designDocument: design,
      });

      await redis.set(redisKey(id), JSON.stringify(design), {
        ex: REDIS_TTL_SECONDS,
      });

      return { sessionId: id };
    }),

  get: protectedProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ ctx, input }) => {
      // Redis first
      const cached = await redis.get<string>(redisKey(input.sessionId));
      if (cached) {
        return JSON.parse(typeof cached === "string" ? cached : JSON.stringify(cached)) as AgentSystemDesign;
      }

      // Fall back to PostgreSQL
      const row = await db.query.arenaSessions.findFirst({
        where: and(
          eq(arenaSessions.id, input.sessionId),
          eq(arenaSessions.userId, ctx.session.user.id)
        ),
      });

      if (!row) throw new Error("Session not found");
      return row.designDocument as AgentSystemDesign;
    }),

  save: protectedProcedure
    .input(
      z.object({
        sessionId: z.string(),
        design: z.any(), // validated by the design type at the call site
        currentStep: z.number().min(1).max(8),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const updated = {
        ...(input.design as AgentSystemDesign),
        updatedAt: new Date().toISOString(),
      };

      // Always write to Redis immediately
      await redis.set(redisKey(input.sessionId), JSON.stringify(updated), {
        ex: REDIS_TTL_SECONDS,
      });

      // Flush to PostgreSQL every save (debounced at the client, so this is safe)
      await db
        .update(arenaSessions)
        .set({
          designDocument: updated,
          currentStep: input.currentStep,
          updatedAt: new Date(),
        })
        .where(
          and(
            eq(arenaSessions.id, input.sessionId),
            eq(arenaSessions.userId, ctx.session.user.id)
          )
        );

      return { ok: true };
    }),

  listByUser: protectedProcedure.query(async ({ ctx }) => {
    return db.query.arenaSessions.findMany({
      where: eq(arenaSessions.userId, ctx.session.user.id),
      columns: {
        id: true,
        useCaseId: true,
        track: true,
        currentStep: true,
        published: true,
        createdAt: true,
        updatedAt: true,
      },
    });
  }),

  publish: protectedProcedure
    .input(z.object({ sessionId: z.string() }))
    .mutation(async ({ ctx, input }) => {
      await db
        .update(arenaSessions)
        .set({ published: true, publishedAt: new Date() })
        .where(
          and(
            eq(arenaSessions.id, input.sessionId),
            eq(arenaSessions.userId, ctx.session.user.id)
          )
        );
      return { ok: true };
    }),
});
