import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// Landing page FarmingMart: satu-satunya data yang disimpan adalah
// minat gabung dari petani/pembeli lewat form ajakan di halaman.
export const joinInterests = sqliteTable("join_interests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  role: text("role", { enum: ["petani", "pembeli"] }).notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  location: text("location").notNull().default(""),
  createdAt: integer("created_at", { mode: "timestamp_ms" }).notNull().$defaultFn(() => new Date()),
});
