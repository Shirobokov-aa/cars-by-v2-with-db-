import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import * as schema from "./schema";
import { hash } from "bcrypt-ts";

export async function seed(db: PostgresJsDatabase<typeof schema>) {
  console.log("Seeding database...");

  try {
    const existingAdmin = await db.select().from(schema.admins).limit(1);

    if (existingAdmin.length > 0) {
      console.log("❌ Администратор уже существует в базе данных");
      process.exit(0);
    }

    const password = "admin123456";
    const hashedPassword = await hash(password, 10);

    await db.insert(schema.admins).values({
      name: "Главный Администратор",
      email: "admin@example.com",
      password: hashedPassword,
    });

    console.log("✅ Первый администратор успешно создан!");
    console.log("📧 Email: admin@example.com");
    console.log("🔑 Пароль:", password);
    console.log("\n⚠️ Рекомендуется сменить пароль после первого входа!");
  } catch (error) {
    console.error("Error seeding database:", error);
  }
}
