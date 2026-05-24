import Database from "better-sqlite3"
import { drizzle } from "drizzle-orm/better-sqlite3"
import * as schema from "./schema"

const sqlite = new Database("app.db")

sqlite.pragma("foreign_keys = ON")

const db = drizzle(sqlite, { schema })

const initDb = () => {
  const katasTableExists = sqlite
    .prepare(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='katas'"
    )
    .all().length > 0

  if (!katasTableExists) {
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS katas (
        id INTEGER PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT NOT NULL,
        category TEXT NOT NULL,
        difficulty TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE IF NOT EXISTS solutions (
        id INTEGER PRIMARY KEY,
        kata_id INTEGER NOT NULL,
        language TEXT NOT NULL,
        code TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (kata_id) REFERENCES katas(id) ON DELETE CASCADE
      );
    `)
  }
}

initDb()

export { db }
