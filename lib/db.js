import sql from "mssql";

const config = {
  server: process.env.DB_SERVER || "localhost",
  database: process.env.DB_NAME || "product_listing",
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  options: {
    encrypt: false, // local development
    trustServerCertificate: true,
    ...(process.env.DB_INSTANCE ? { instanceName: process.env.DB_INSTANCE } : {}),
  },
  // a named instance is found via SQL Browser, so do not set a port for it
  ...(!process.env.DB_INSTANCE ? { port: Number(process.env.DB_PORT) || 1433 } : {}),
};

// Reuse one connection pool across hot reloads in development.
const g = globalThis;

export async function getPool() {
  if (!g.mssqlPool) {
    g.mssqlPool = new sql.ConnectionPool(config)
      .connect()
      .catch((err) => {
        g.mssqlPool = null; // allow a retry on the next request
        throw err;
      });
  }
  return g.mssqlPool;
}

export { sql };
