import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'
import * as schema from './schema'
import { seed } from './seed'
import { runMigrations } from './migrate'

const connectionString = process.env.DATABASE_URL || 'postgres://postgres:123@localhost:5433/carbuy'

const client = postgres(connectionString)
export const db = drizzle(client, { schema })

export async function initDatabase() {
  try {
    await runMigrations(db)
    await seed(db)

    console.log("Database initialized successfully")
  } catch (error) {
    console.error("Failed to initialize database:", error)
  }
}
