import {
  pgTable,
  text,
  timestamp,
  boolean,
  jsonb,
  integer,
  unique,
} from "drizzle-orm/pg-core";

// ─── Auth.js required tables ──────────────────────────────────────────────────

export const users = pgTable("users", {
  id: text("id").primaryKey(),
  name: text("name"),
  email: text("email").notNull().unique(),
  emailVerified: timestamp("email_verified"),
  image: text("image"),
  passwordHash: text("password_hash"),
  track: text("track", { enum: ["practitioner", "strategist"] }),
  // Encrypted external LLM API key (per-user AI Coach config)
  llmApiKeyEncrypted: text("llm_api_key_encrypted"),
  llmBaseUrl: text("llm_base_url"),
  llmModel: text("llm_model"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const accounts = pgTable("accounts", {
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  type: text("type").notNull(),
  provider: text("provider").notNull(),
  providerAccountId: text("provider_account_id").notNull(),
  refreshToken: text("refresh_token"),
  accessToken: text("access_token"),
  expiresAt: integer("expires_at"),
  tokenType: text("token_type"),
  scope: text("scope"),
  idToken: text("id_token"),
  sessionState: text("session_state"),
});

export const sessions = pgTable("sessions", {
  sessionToken: text("session_token").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires").notNull(),
});

export const verificationTokens = pgTable(
  "verification_tokens",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires").notNull(),
  },
  (t) => [unique().on(t.identifier, t.token)]
);

// ─── Module progress ──────────────────────────────────────────────────────────

export const moduleProgress = pgTable(
  "module_progress",
  {
    id: text("id").primaryKey(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    moduleId: integer("module_id").notNull(), // 1–8
    status: text("status", {
      enum: ["locked", "available", "in_progress", "complete"],
    })
      .notNull()
      .default("locked"),
    score: integer("score"), // 0–100, from knowledge check
    timeSpentSeconds: integer("time_spent_seconds").default(0),
    completedAt: timestamp("completed_at"),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (t) => [unique().on(t.userId, t.moduleId)]
);

// ─── Arena sessions ───────────────────────────────────────────────────────────

export const arenaSessions = pgTable("arena_sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  useCaseId: text("use_case_id").notNull(),
  track: text("track", { enum: ["practitioner", "strategist"] }).notNull(),
  currentStep: integer("current_step").notNull().default(1), // 1–7
  // Full design document stored as JSONB — flushed from Redis on session close
  designDocument: jsonb("design_document"),
  published: boolean("published").notNull().default(false),
  publishedAt: timestamp("published_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ─── Evaluation results ───────────────────────────────────────────────────────

export const evaluations = pgTable("evaluations", {
  id: text("id").primaryKey(),
  sessionId: text("session_id")
    .notNull()
    .references(() => arenaSessions.id, { onDelete: "cascade" }),
  rubricScores: jsonb("rubric_scores").notNull(), // RubricScore[]
  evaluatedAt: timestamp("evaluated_at").defaultNow().notNull(),
});

// ─── Assessment results ───────────────────────────────────────────────────────

export const assessmentResults = pgTable("assessment_results", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  moduleId: integer("module_id").notNull(),
  answers: jsonb("answers").notNull(), // { questionId: answer }[]
  score: integer("score").notNull(), // 0–100
  passed: boolean("passed").notNull(),
  submittedAt: timestamp("submitted_at").defaultNow().notNull(),
});

// ─── Gallery comments ─────────────────────────────────────────────────────────

export const galleryComments = pgTable("gallery_comments", {
  id: text("id").primaryKey(),
  sessionId: text("session_id")
    .notNull()
    .references(() => arenaSessions.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  body: text("body").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
