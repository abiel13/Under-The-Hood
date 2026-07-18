import { open, Database } from "sqlite";
import sqlite3 from "sqlite3";

let db: Database | null = null;

export async function initializeDatabase() {
    db = await open({
        filename: "./database.db",
        driver: sqlite3.Database,
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT NOT NULL UNIQUE,
            password_hash TEXT NOT NULL,
            password_salt TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
    `);

    return db;
}

export function getDatabase() {
    if (!db) {
        throw new Error(
            "Database has not been initialized. Call initializeDatabase() first."
        );
    }

    return db;
}