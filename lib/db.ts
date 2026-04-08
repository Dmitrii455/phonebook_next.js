import { Pool } from 'pg';

// let port: number;
const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
});


export { pool };