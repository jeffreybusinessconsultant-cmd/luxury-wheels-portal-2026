import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===

// Cars/Fleet
export const cars = pgTable("cars", {
  id: serial("id").primaryKey(),
  make: text("make").notNull(),
  model: text("model").notNull(),
  year: integer("year").notNull(),
  imageUrl: text("image_url").notNull(),
  pricePerDay: integer("price_per_day"), // Optional, for display
  category: text("category").notNull(), // 'Luxury', 'SUV', 'Sports', etc.
  description: text("description"),
  features: text("features").array(),
  isAvailable: boolean("is_available").default(true),
});

// Membership Inquiries / Contact Form
export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message").notNull(),
  type: text("type").default("general"), // 'membership', 'booking', 'general'
  createdAt: timestamp("created_at").defaultNow(),
});

// Memberships (if we were to have plans)
export const membershipPlans = pgTable("membership_plans", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  price: text("price").notNull(), // e.g. "$1000/month"
  features: text("features").array(),
  description: text("description"),
});


// === BASE SCHEMAS ===
export const insertCarSchema = createInsertSchema(cars).omit({ id: true });
export const insertInquirySchema = createInsertSchema(inquiries).omit({ id: true, createdAt: true });
export const insertMembershipPlanSchema = createInsertSchema(membershipPlans).omit({ id: true });

// === EXPLICIT API CONTRACT TYPES ===

// Car Types
export type Car = typeof cars.$inferSelect;
export type InsertCar = z.infer<typeof insertCarSchema>;
export type CarResponse = Car;
export type CarsListResponse = Car[];

// Inquiry Types
export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
export type CreateInquiryRequest = InsertInquiry;
export type InquiryResponse = Inquiry;

// Membership Plan Types
export type MembershipPlan = typeof membershipPlans.$inferSelect;
export type InsertMembershipPlan = z.infer<typeof insertMembershipPlanSchema>;
export type MembershipPlanResponse = MembershipPlan;
