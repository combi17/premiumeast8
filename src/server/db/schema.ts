import { sql } from "drizzle-orm";
import {
  boolean, check, index, integer, jsonb, pgEnum, pgTable, text, timestamp, uuid,
} from "drizzle-orm/pg-core";
import { INQUIRY_STATUSES, type BlogPost, type CountryCode, type Property } from "@/data/content";

const dates = () => ({
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const advisorProfile = pgTable("advisor_profile", {
  id: integer().primaryKey().default(1),
  name: text().notNull(),
  role: text().notNull(),
  email: text().notNull(),
  phone: text().notNull(),
  whatsapp: text().notNull(),
  office: text().notNull(),
  photo: text().notNull().default(""),
  bio: text().notNull().default(""),
  linkedin: text().notNull().default(""),
  facebook: text().notNull().default(""),
  ...dates(),
}, (table) => [check("advisor_singleton", sql`${table.id} = 1`)]);

export const properties = pgTable("properties", {
  id: uuid().primaryKey(),
  slug: text().notNull().unique(),
  published: boolean().notNull().default(false),
  content: jsonb().$type<Omit<Property, "id" | "slug" | "createdAt" | "secondaryPrice">>().notNull(),
  ...dates(),
}, (table) => [index("properties_published_created_idx").on(table.createdAt).where(sql`${table.published}`)]);

export const articles = pgTable("articles", {
  id: uuid().primaryKey(),
  slug: text().notNull().unique(),
  published: boolean().notNull().default(false),
  content: jsonb().$type<Omit<BlogPost, "id" | "slug">>().notNull(),
  ...dates(),
}, (table) => [index("articles_published_idx").on(table.slug).where(sql`${table.published}`)]);

export const mediaAssets = pgTable("media_assets", {
  key: text().primaryKey(),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
});

export const inquiryStatus = pgEnum("inquiry_status", INQUIRY_STATUSES);
export const inquiries = pgTable("inquiries", {
  id: uuid().primaryKey(),
  kind: text().$type<"consultation" | "viewing">().notNull(),
  name: text().notNull(),
  email: text().notNull(),
  message: text().notNull(),
  country: text().$type<CountryCode>().notNull(),
  format: text().$type<"virtual" | "in-person">().notNull(),
  mandate: text().$type<"investor" | "individual" | "corporate">(),
  propertyId: uuid("property_id").references(() => properties.id, { onDelete: "set null" }),
  propertyReference: text("property_reference"),
  status: inquiryStatus().notNull().default("new"),
  notification: text().$type<"pending" | "sent" | "failed" | "unconfigured">().notNull().default("pending"),
  ...dates(),
});

export const adminUsers = pgTable("admin_users", {
  id: uuid().primaryKey().defaultRandom(),
  email: text().notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  ...dates(),
});

export const adminSessions = pgTable("admin_sessions", {
  tokenHash: text("token_hash").primaryKey(),
  userId: uuid("user_id").notNull().references(() => adminUsers.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
}, (table) => [
  index("admin_sessions_user_idx").on(table.userId),
  index("admin_sessions_expires_idx").on(table.expiresAt),
]);

export const rateLimits = pgTable("rate_limits", {
  key: text().primaryKey(),
  attempts: integer().notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});
