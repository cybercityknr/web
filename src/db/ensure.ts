import { pool } from "./index";

/**
 * Creates the database tables on first use, so connecting a database is just:
 * paste DATABASE_URL into Vercel → Redeploy. No command-line step needed.
 *
 * Every statement is "IF NOT EXISTS", so running it again is always safe and
 * never touches existing data. Keep this in sync with src/db/schema.ts.
 */
const STATEMENTS: string[] = [
  `CREATE TABLE IF NOT EXISTS site_settings (
    id integer PRIMARY KEY,
    business_name text NOT NULL DEFAULT 'Cyber City',
    tagline text NOT NULL DEFAULT 'Internet Cafe & Online Services',
    hero_title text NOT NULL DEFAULT '',
    hero_subtitle text NOT NULL DEFAULT '',
    about_text text NOT NULL DEFAULT '',
    phone text NOT NULL DEFAULT '',
    whatsapp text NOT NULL DEFAULT '',
    email text NOT NULL DEFAULT '',
    address text NOT NULL DEFAULT '',
    map_query text NOT NULL DEFAULT '',
    open_time text NOT NULL DEFAULT '09:00',
    close_time text NOT NULL DEFAULT '21:00',
    working_days text NOT NULL DEFAULT 'Monday – Saturday',
    holiday_note text NOT NULL DEFAULT '',
    announcement text NOT NULL DEFAULT '',
    updated_at timestamp DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS services (
    id serial PRIMARY KEY,
    title text NOT NULL,
    description text NOT NULL DEFAULT '',
    documents text NOT NULL DEFAULT '',
    category text NOT NULL DEFAULT 'Other Services',
    icon text NOT NULL DEFAULT 'FileText',
    price text NOT NULL DEFAULT '',
    popular boolean NOT NULL DEFAULT false,
    active boolean NOT NULL DEFAULT true,
    sort_order integer NOT NULL DEFAULT 0,
    created_at timestamp DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS notices (
    id serial PRIMARY KEY,
    title text NOT NULL,
    body text NOT NULL DEFAULT '',
    link_url text NOT NULL DEFAULT '',
    badge text NOT NULL DEFAULT 'Info',
    pinned boolean NOT NULL DEFAULT false,
    active boolean NOT NULL DEFAULT true,
    created_at timestamp DEFAULT now()
  )`,
  `CREATE TABLE IF NOT EXISTS pricing (
    id serial PRIMARY KEY,
    item text NOT NULL,
    details text NOT NULL DEFAULT '',
    price text NOT NULL DEFAULT '',
    active boolean NOT NULL DEFAULT true,
    sort_order integer NOT NULL DEFAULT 0,
    created_at timestamp DEFAULT now()
  )`,
  // Upgrade path: databases created before the "documents to bring" field existed.
  `ALTER TABLE services ADD COLUMN IF NOT EXISTS documents text NOT NULL DEFAULT ''`,
  `CREATE TABLE IF NOT EXISTS enquiries (
    id serial PRIMARY KEY,
    name text NOT NULL,
    phone text NOT NULL,
    service text NOT NULL DEFAULT 'General',
    message text NOT NULL DEFAULT '',
    status text NOT NULL DEFAULT 'new',
    created_at timestamp DEFAULT now()
  )`,
];

let tablesReady: Promise<void> | null = null;

/** Safe to call from anywhere, any number of times — work happens once per server instance. */
export function ensureTables(): Promise<void> {
  if (!tablesReady) {
    tablesReady = (async () => {
      for (const statement of STATEMENTS) {
        await pool.query(statement);
      }
    })().catch((err) => {
      tablesReady = null; // allow a retry on the next request
      throw err;
    });
  }
  return tablesReady;
}
