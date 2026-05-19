import { router } from "../trpc";
import { sessionRouter } from "./session";
import { progressRouter } from "./progress";
import { galleryRouter } from "./gallery";
import { userRouter } from "./user";

export const appRouter = router({
  session: sessionRouter,
  progress: progressRouter,
  gallery: galleryRouter,
  user: userRouter,
});

export type AppRouter = typeof appRouter;
