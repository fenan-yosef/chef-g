import { neon } from "@neondatabase/serverless"
import { Pool } from "@neondatabase/serverless"

// Use the DATABASE_URL environment variable for the connection string
const sql = neon(process.env.DATABASE_URL!)

// For connection pooling, you might use Pool:
// const pool = new Pool({ connectionString: process.env.DATABASE_URL });
// export { pool };

export { sql }
