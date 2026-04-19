import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

const sslConfig =
  process.env.NODE_ENV === "production"
    ? {
        rejectUnauthorized: true,
      }
    : false;

const pool = new Pool({
  connectionString: connectionString,
  ssl: sslConfig,
});

export default pool;
