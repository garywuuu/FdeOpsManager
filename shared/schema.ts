import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, serial, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export const customers = pgTable("customers", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  tier: text("tier").notNull(),
  status: text("status").notNull(),
  arr: text("arr").notNull(),
  health: integer("health").notNull().default(100),
  lastActive: text("last_active").notNull().default("Just now"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertCustomerSchema = createInsertSchema(customers).omit({
  id: true,
  createdAt: true,
});

export type InsertCustomer = z.infer<typeof insertCustomerSchema>;
export type Customer = typeof customers.$inferSelect;

export const deliverables = pgTable("deliverables", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  client: text("client").notNull(),
  type: text("type").notNull(),
  status: text("status").notNull().default("Draft"),
  dueDate: text("due_date").notNull(),
  assignee: text("assignee").notNull().default("Unassigned"),
  progress: integer("progress").notNull().default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertDeliverableSchema = createInsertSchema(deliverables).omit({
  id: true,
  createdAt: true,
});

export type InsertDeliverable = z.infer<typeof insertDeliverableSchema>;
export type Deliverable = typeof deliverables.$inferSelect;

export const workflows = pgTable("workflows", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  trigger: text("trigger").notNull(),
  steps: integer("steps").notNull(),
  status: text("status").notNull().default("active"),
  lastRun: text("last_run").notNull().default("Never"),
  tags: text("tags").array().notNull().default(sql`ARRAY[]::text[]`),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertWorkflowSchema = createInsertSchema(workflows).omit({
  id: true,
  createdAt: true,
});

export type InsertWorkflow = z.infer<typeof insertWorkflowSchema>;
export type Workflow = typeof workflows.$inferSelect;

export const pipelines = pgTable("pipelines", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  source: text("source").notNull(),
  dest: text("dest").notNull(),
  status: text("status").notNull().default("Waiting"),
  rows: text("rows").notNull().default("-"),
  latency: text("latency").notNull().default("-"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertPipelineSchema = createInsertSchema(pipelines).omit({
  id: true,
  createdAt: true,
});

export type InsertPipeline = z.infer<typeof insertPipelineSchema>;
export type Pipeline = typeof pipelines.$inferSelect;

export const evals = pgTable("evals", {
  id: serial("id").primaryKey(),
  prompt: text("prompt").notNull(),
  expected: text("expected").notNull(),
  actual: text("actual").notNull(),
  score: text("score").notNull(),
  status: text("status").notNull(),
  model: text("model").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertEvalSchema = createInsertSchema(evals).omit({
  id: true,
  createdAt: true,
});

export type InsertEval = z.infer<typeof insertEvalSchema>;
export type Eval = typeof evals.$inferSelect;
