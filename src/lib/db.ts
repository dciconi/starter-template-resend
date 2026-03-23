import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/db/schema";

const connectionString = process.env.DATABASE_URL;

// During build, DATABASE_URL may not be set. Provide a dummy to avoid
// crashing the import, but actual queries will fail without a real URL.
const sql = neon(
  connectionString || "postgresql://user:pass@host.neon.tech/neondb"
);

export const db = drizzle({ client: sql, schema });
