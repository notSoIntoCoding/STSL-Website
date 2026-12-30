import { Pool } from "pg";
import dotenv from 'dotenv';
dotenv.config();

const connection_string = process.env.DATABASE_URL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});

const connection = pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.log('Connection failed', err.stack)
    }
    else {
        console.log("Connection successfull!", res.rows[0].now)
    }
});

const result = await pool.query(`
    SELECT current_database(), current_user, current_schema()
`);

console.log(result.rows[0]);

export default {result, connection}