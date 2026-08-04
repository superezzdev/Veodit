import "dotenv/config";
import { defineConfig } from "drizzle-kit";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  console.warn(
    "\x1b[33m%s\x1b[0m",
    "[drizzle-kit] Warning: DATABASE_URL is not defined in environment variables.\n" +
      "To connect Drizzle Studio or run migrations against Neon PostgreSQL,\n" +
      "please set DATABASE_URL in .env.local (e.g., DATABASE_URL=postgresql://user:pass@ep-xyz.neon.tech/neondb?sslmode=require)."
  );
}

export default defineConfig({
  out: "./drizzle",
  schema: "./db/schema/index.ts",
  dialect: "postgresql",
  dbCredentials: {
    url: databaseUrl || "",
  },
});
