import { initDatabase } from "../db";

console.log("Running database initialization script...");

initDatabase()
  .then(() => {
    console.log("Database initialization completed successfully");
    // Exit successfully
    process.exit(0);
  })
  .catch((error) => {
    console.error("Database initialization failed:", error);
    // Exit with error
    process.exit(1);
  });
