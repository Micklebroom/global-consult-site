import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

export const leads = pgTable("leads", {
  id: integer("id").generatedAlwaysAsIdentity().primaryKey(),
  fullName: varchar("full_name", { length: 160 }).notNull(),
  email: varchar("email", { length: 190 }).notNull(),
  phone: varchar("phone", { length: 80 }),
  preferredChannel: varchar("preferred_channel", { length: 40 }).default("email").notNull(),
  serviceInterest: varchar("service_interest", { length: 140 }).notNull(),
  language: varchar("language", { length: 8 }).notNull().default("bg"),
  budgetRange: varchar("budget_range", { length: 80 }),
  message: text("message").notNull(),
  sourcePage: varchar("source_page", { length: 255 }),
  acceptedPolicy: boolean("accepted_policy").notNull().default(false),
  meta: jsonb("meta"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});
