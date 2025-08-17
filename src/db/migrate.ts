import { migrate } from "drizzle-orm/postgres-js/migrator";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import * as schema from "./schema";
import postgres from "postgres";

export async function runMigrations(db: PostgresJsDatabase<typeof schema>) {
  console.log("Running migrations...");

  const migrationClient = postgres(process.env.DATABASE_URL || "postgres://postgres:123@localhost:5433/carbuy", {
    max: 1,
  });

  try {
    await migrate(db, { migrationsFolder: "drizzle" });
    console.log("Migrations completed");
  } catch (error) {
    console.error("Migration failed:", error);
    throw error;
  } finally {
    await migrationClient.end();
  }
}
