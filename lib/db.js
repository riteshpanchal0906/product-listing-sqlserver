import { Pool } from "pg";

// Reuse one pool across hot reloads in development.
const globalForPg = globalThis;
export const pool =
  globalForPg.pgPool ?? new Pool({ connectionString: process.env.DATABASE_URL });
if (process.env.NODE_ENV !== "production") globalForPg.pgPool = pool;
