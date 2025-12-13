import { Pool } from "pg";
import dotenv from "dotenv";

dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Only test DB connection in non-test environments
 * This prevents Jest open-handle errors
 */
if (process.env.NODE_ENV !== "test") {
  pool
    .query("SELECT 1")
    .then(() => console.log("✅ Database connected successfully"))
    .catch((err) =>
      console.error("❌ Database connection error:", err.message)
    );
}

export default {
  query: (text: string, params?: any[]) => pool.query(text, params),
  pool,
};
