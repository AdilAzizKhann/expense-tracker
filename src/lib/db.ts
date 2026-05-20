import Database from "better-sqlite3";
import path from "path";

let db: Database.Database | null = null;

export function getDb(): Database.Database {
  if (db) return db;

  const dbPath = path.join(process.cwd(), "expenses.db");
  db = new Database(dbPath);

  // Use WAL mode for better concurrent read performance
  db.pragma("journal_mode = WAL");

  db.exec(`
    CREATE TABLE IF NOT EXISTS expenses (
      id        INTEGER PRIMARY KEY AUTOINCREMENT,
      title     TEXT    NOT NULL,
      amount    REAL    NOT NULL CHECK (amount > 0),
      category  TEXT    NOT NULL CHECK (category IN ('food', 'transport', 'utilities', 'other')),
      date      TEXT    NOT NULL,
      createdAt TEXT    NOT NULL
    )
  `);

  return db;
}
