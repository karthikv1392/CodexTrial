import { z } from "zod";
import { eq, and } from "drizzle-orm";
import { createId } from "@paralleldrive/cuid2";
import { router, protectedProcedure } from "../trpc";
import { db } from "../db";
import { moduleProgress } from "../db/schema";

export const progressRouter = router({
  getAll: protectedProcedure.query(async ({ ctx }) => {
    return db.query.moduleProgress.findMany({
      where: eq(moduleProgress.userId, ctx.session.user.id),
    });
  }),

  upsert: protectedProcedure
    .input(
      z.object({
        moduleId: z.number().min(1).max(8),
        status: z.enum(["locked", "available", "in_progress", "complete"]),
        score: z.number().min(0).max(100).optional(),
        timeSpentSeconds: z.number().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      const existing = await db.query.moduleProgress.findFirst({
        where: and(
          eq(moduleProgress.userId, ctx.session.user.id),
          eq(moduleProgress.moduleId, input.moduleId)
        ),
      });

      if (existing) {
        await db
          .update(moduleProgress)
          .set({
            status: input.status,
            score: input.score ?? existing.score,
            timeSpentSeconds:
              input.timeSpentSeconds !== undefined
                ? (existing.timeSpentSeconds ?? 0) + input.timeSpentSeconds
                : existing.timeSpentSeconds,
            completedAt:
              input.status === "complete" && !existing.completedAt
                ? new Date()
                : existing.completedAt,
            updatedAt: new Date(),
          })
          .where(eq(moduleProgress.id, existing.id));
      } else {
        await db.insert(moduleProgress).values({
          id: createId(),
          userId: ctx.session.user.id,
          moduleId: input.moduleId,
          status: input.status,
          score: input.score,
          timeSpentSeconds: input.timeSpentSeconds ?? 0,
          completedAt: input.status === "complete" ? new Date() : undefined,
        });
      }

      return { ok: true };
    }),
});
