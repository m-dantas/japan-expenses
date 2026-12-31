import { sql } from "drizzle-orm";
import { boolean, pgPolicy, pgSchema, pgTable, unique, uuid, varchar } from "drizzle-orm/pg-core";
import { authenticatedRole, authUid, authUsers } from "drizzle-orm/supabase";

export const appSchema = pgSchema("japan_expenses")

export const categories = appSchema.table(
  "categories",
  {
    id: uuid().primaryKey().defaultRandom(),
    name: varchar({ length: 60 }).notNull(),
    isFixedCost: boolean("is_fixed_cost").notNull().default(false),
    userId: uuid("user_id")
      .notNull()
      .references(() => authUsers.id, { onDelete: "cascade" }),
  },
  (table) => [
    unique().on(table.userId, table.name),
    pgPolicy("categories_owner", {
      for: "all",
      to: authenticatedRole,
      using: sql`${table.userId} = ${authUid}`,
      withCheck: sql`${table.userId} = ${authUid}`,
    }),
  ],
);