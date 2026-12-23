import {
  boolean,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";

/** Single-row table (id = 1) holding all editable business / site content. */
export const siteSettings = pgTable("site_settings", {
  id: integer("id").primaryKey(),
  businessName: text("business_name").notNull().default("Cyber City"),
  tagline: text("tagline").notNull().default("Internet Cafe & Online Services"),
  heroTitle: text("hero_title").notNull().default(""),
  heroSubtitle: text("hero_subtitle").notNull().default(""),
  aboutText: text("about_text").notNull().default(""),
  phone: text("phone").notNull().default(""),
  whatsapp: text("whatsapp").notNull().default(""),
  email: text("email").notNull().default(""),
  address: text("address").notNull().default(""),
  mapQuery: text("map_query").notNull().default(""),
  openTime: text("open_time").notNull().default("09:00"),
  closeTime: text("close_time").notNull().default("21:00"),
  workingDays: text("working_days").notNull().default("Monday – Saturday"),
  holidayNote: text("holiday_note").notNull().default(""),
  announcement: text("announcement").notNull().default(""),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const services = pgTable("services", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  /** Documents the customer should bring — one per line. */
  documents: text("documents").notNull().default(""),
  category: text("category").notNull().default("Other Services"),
  icon: text("icon").notNull().default("FileText"),
  price: text("price").notNull().default(""),
  popular: boolean("popular").notNull().default(false),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const notices = pgTable("notices", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  body: text("body").notNull().default(""),
  linkUrl: text("link_url").notNull().default(""),
  badge: text("badge").notNull().default("Info"),
  pinned: boolean("pinned").notNull().default(false),
  active: boolean("active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

export const pricing = pgTable("pricing", {
  id: serial("id").primaryKey(),
  item: text("item").notNull(),
  details: text("details").notNull().default(""),
  price: text("price").notNull().default(""),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const enquiries = pgTable("enquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  service: text("service").notNull().default("General"),
  message: text("message").notNull().default(""),
  status: text("status").notNull().default("new"),
  createdAt: timestamp("created_at").defaultNow(),
});

export type SiteSettings = typeof siteSettings.$inferSelect;
export type Service = typeof services.$inferSelect;
export type Notice = typeof notices.$inferSelect;
export type PriceItem = typeof pricing.$inferSelect;
export type Enquiry = typeof enquiries.$inferSelect;
