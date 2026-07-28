import { open, Database } from "sqlite";
import sqlite3 from "sqlite3";

let db: Database | null = null;

export async function initializeDatabase() {
  db = await open({
    filename: "./database.db",
    driver: sqlite3.Database,
  });

  await db.exec(`
     CREATE TABLE IF NOT EXISTS urls (

id INTEGER PRIMARY KEY AUTOINCREMENT,

original_url TEXT NOT NULL,

short_code TEXT UNIQUE NOT NULL,

created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);
    `);

  return db;
}

export function getDatabase() {
  if (!db) {
    throw new Error(
      "Database has not been initialized. Call initializeDatabase() first.",
    );
  }

  return db;
}
