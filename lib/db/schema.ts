import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core"

export const katas = sqliteTable("katas", {
  id: integer("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(),
  difficulty: text("difficulty").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
})

export const solutions = sqliteTable("solutions", {
  id: integer("id").primaryKey(),
  kataId: integer("kata_id")
    .notNull()
    .references(() => katas.id),
  language: text("language").notNull(),
  code: text("code").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
})

export type Kata = typeof katas.$inferSelect
export type KataInsert = typeof katas.$inferInsert
export type Solution = typeof solutions.$inferSelect
export type SolutionInsert = typeof solutions.$inferInsert
