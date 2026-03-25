import { pgTable, serial, timestamp, varchar, text, jsonb, integer, boolean, index } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"

// ============================================
// 用户表
// ============================================
export const users = pgTable(
  "users",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    email: varchar("email", { length: 255 }).notNull().unique(),
    passwordHash: text("password_hash").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("users_email_idx").on(table.email),
  ]
);

// ============================================
// 存档表
// ============================================
export const saves = pgTable(
  "saves",
  {
    id: varchar("id", { length: 36 })
      .primaryKey()
      .default(sql`gen_random_uuid()`),
    userId: varchar("user_id", { length: 36 }).notNull(),
    slotName: varchar("slot_name", { length: 100 }).notNull(),
    currentNodeId: varchar("current_node_id", { length: 100 }).notNull(),
    playerStats: jsonb("player_stats").notNull(),
    environmentVars: jsonb("environment_vars").notNull(),
    history: jsonb("history").notNull(),
    background: jsonb("background").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("saves_user_id_idx").on(table.userId),
  ]
);

// ============================================
// 系统健康检查表（Supabase 系统表，禁止删除）
// ============================================
export const healthCheck = pgTable("health_check", {
  id: serial().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true, mode: 'string' }).defaultNow(),
});
