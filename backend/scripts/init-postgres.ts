import { Pool } from "pg";
import { validateEnv } from "../env/schema";

/**
 * Initialize PostgreSQL database and run migrations if needed
 * This script is executed during Fly.io deployment
 */
async function initPostgres() {
  console.log("🗄️  Initializing PostgreSQL database...");
  try {
    const env = validateEnv();
    const pool = new Pool({
      connectionString: env.DATABASE_URI,
    });
    // Test connection
    const client = await pool.connect();
    console.log("✅ Database connection successful");
    // Check if migrations table exists
    const result = await client.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_schema = 'public'
        AND table_name = 'payload_migrations'
      );
    `);
    const migrationsTableExists = result.rows[0].exists;
    if (!migrationsTableExists) {
      console.log("📦 First deployment detected - Payload will create tables automatically");
    } else {
      console.log("✅ Migrations table exists - database is ready");
    }
    client.release();
    await pool.end();
    console.log("✅ PostgreSQL initialization complete");
  } catch (error) {
    console.error("❌ PostgreSQL initialization failed:", error);
    process.exit(1);
  }
}

initPostgres();
