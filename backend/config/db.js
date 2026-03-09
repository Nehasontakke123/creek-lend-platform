import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'creek_lend_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  multipleStatements: true
});

export const query = async (sql, values) => {
  const safeValues = values ? values.map(v => v === undefined ? null : v) : undefined;
  const [results] = await pool.execute(sql, safeValues);
  return results;
};

export default pool;
