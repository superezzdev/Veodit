import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "DATABASE_URL environment variable is required in production."
    );
  } else {
    console.warn(
      "\x1b[33m%s\x1b[0m",
      "[db] Warning: DATABASE_URL is missing in environment variables. Add your Neon PostgreSQL URL to .env.local to enable database features."
    );
  }
}

// Dummy fallback to prevent build-time crashes when DATABASE_URL is not set during initial setup
const connectionString =
  databaseUrl || "postgresql://placeholder:placeholder@ep-placeholder.neon.tech/neondb?sslmode=require";

const sql = neon(connectionString);

export const db = drizzle(sql, { schema });
