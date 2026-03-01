import { drizzle } from 'drizzle-orm/node-postgres';
import pg from 'pg';
import * as schema from './schema.js';

const { Pool } = pg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  // Turn SSL on or off depending on environment.  Many local Postgres
  // installations don’t support SSL, which results in the error you saw:
  //
  //   DrizzleQueryError: Failed query: ...
  //   cause: Error: The server does not support SSL connections
  //
  // To avoid this when developing locally you can set DATABASE_SSL=false
  // in your environment (or omit it entirely when NODE_ENV !== 'production').
  // In production the default behaviour is to enable SSL (rejectUnauthorized
  // is set to false so self‑signed certificates won’t blow up the connection).
  ssl:
    process.env.DATABASE_SSL === 'false'
      ? false
      : process.env.NODE_ENV === 'production' || process.env.DATABASE_SSL === 'true'
      ? { rejectUnauthorized: false }
      : false,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

export const db = drizzle(pool, { schema });
export { pool };
