import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";

export const countryClicks = pgTable("country_clicks", {
  id: serial("id").primaryKey(),
  countryCode: text("country_code").notNull(),
  clickedAt: timestamp("clicked_at", { withTimezone: true }).defaultNow().notNull(),
});

export const suggestionCache = pgTable("suggestion_cache", {
  id: serial("id").primaryKey(),
  countryCode: text("country_code").notNull().unique(),
  suggestions: text("suggestions").notNull(), // JSON array string
  generatedAt: timestamp("generated_at", { withTimezone: true }).defaultNow().notNull(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
});

export type CountryClick = typeof countryClicks.$inferSelect;
export type SuggestionCache = typeof suggestionCache.$inferSelect;
