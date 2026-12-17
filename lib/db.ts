import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

export interface LeadMessage {
  id: number;
  name: string;
  email: string;
  phone: string;
  suburb: string | null;
  service: string | null;
  message: string;
  property_type: string | null;
  scope: string | null;
  estimate_range: string | null;
  source: string | null;
  created_at: string;
}

let cachedDb: Database.Database | null = null;

function ensureColumns(db: Database.Database) {
  const existing = db
    .prepare("PRAGMA table_info(messages)")
    .all() as Array<{ name: string }>;
  const names = new Set(existing.map((col) => col.name));

  const additions: Array<[string, string]> = [
    ["property_type", "TEXT"],
    ["scope", "TEXT"],
    ["estimate_range", "TEXT"],
    ["source", "TEXT"],
  ];

  for (const [col, type] of additions) {
    if (!names.has(col)) {
      db.exec(`ALTER TABLE messages ADD COLUMN ${col} ${type}`);
    }
  }
}

export function getDb(): Database.Database {
  if (cachedDb) return cachedDb;

  const dbPath =
    process.env.DATABASE_PATH || path.join(process.cwd(), "messages.db");
  const dbDir = path.dirname(dbPath);

  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  const db = new Database(dbPath);
  db.pragma("journal_mode = WAL");

  // Preserve existing leads across restarts — never DROP TABLE here.
  db.exec(`
    CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT,
      phone TEXT,
      suburb TEXT,
      service TEXT,
      message TEXT,
      property_type TEXT,
      scope TEXT,
      estimate_range TEXT,
      source TEXT,
      created_at TEXT NOT NULL
    )
  `);

  ensureColumns(db);
  cachedDb = db;
  return db;
}

export default getDb;
