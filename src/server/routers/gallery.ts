import { z } from "zod";
import { eq, desc, and } from "drizzle-orm";
import { createId } from "@paralleldrive/cuid2";
import { router, protectedProcedure, publicProcedure } from "../trpc";
import { db } from "../db";
import { arenaSessions, galleryComments, users } from "../db/schema";

export const galleryRouter = router({
  list: publicProcedure
    .input(
      z.object({
        useCaseId: z.string().optional(),
        limit: z.number().min(1).max(50).default(20),
        offset: z.number().default(0),
      })
    )
    .query(async ({ input }) => {
      const rows = await db.query.arenaSessions.findMany({
        where: and(
          eq(arenaSessions.published, true),
          input.useCaseId
            ? eq(arenaSessions.useCaseId, input.useCaseId)
            : undefined
        ),
        columns: {
          id: true,
          useCaseId: true,
          track: true,
          currentStep: true,
          publishedAt: true,
          userId: true,
        },
        orderBy: [desc(arenaSessions.publishedAt)],
        limit: input.limit,
        offset: input.offset,
      });
      return rows;
    }),

  getDesign: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      const row = await db.query.arenaSessions.findFirst({
        where: and(
          eq(arenaSessions.id, input.sessionId),
          eq(arenaSessions.published, true)
        ),
      });
      if (!row) throw new Error("Not found");
      return row.designDocument;
    }),

  addComment: protectedProcedure
    .input(z.object({ sessionId: z.string(), body: z.string().min(1).max(1000) }))
    .mutation(async ({ ctx, input }) => {
      await db.insert(galleryComments).values({
        id: createId(),
        sessionId: input.sessionId,
        userId: ctx.session.user!.id!,
        body: input.body,
      });
      return { ok: true };
    }),

  listComments: publicProcedure
    .input(z.object({ sessionId: z.string() }))
    .query(async ({ input }) => {
      return db.query.galleryComments.findMany({
        where: eq(galleryComments.sessionId, input.sessionId),
        orderBy: [desc(galleryComments.createdAt)],
      });
    }),
});
