import { Pool } from 'pg';
import dotenv from 'dotenv';
dotenv.config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

// Test database connection on startup
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

// Test connection
pool.query('SELECT NOW()')
  .then(() => {
    console.log('✅ Database connected successfully');
  })
  .catch((err) => {
    console.error('❌ Database connection error:', err.message);
    console.error('Please check:');
    console.error('1. PostgreSQL is installed and running');
    console.error('2. Database "sweetshop" exists');
    console.error('3. DATABASE_URL in .env is correct');
    console.error('4. PostgreSQL credentials are correct');
  });

export default {
  query: (text: string, params?: any[]) => pool.query(text, params),
  pool,
};
