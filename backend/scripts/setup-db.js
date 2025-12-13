// Database setup script using Node.js
const { Client } = require('pg');
require('dotenv').config();

async function setupDatabase() {
  console.log('🍬 Setting up sweetshop database...\n');

  // Connect to default postgres database first
  const adminClient = new Client({
    connectionString: process.env.DATABASE_URL?.replace(/\/sweetshop/, '/postgres') || 
                      'postgresql://postgres:password@localhost:5432/postgres'
  });

  try {
    await adminClient.connect();
    console.log('✅ Connected to PostgreSQL');

    // Create database
    try {
      await adminClient.query('CREATE DATABASE sweetshop');
      console.log('✅ Database "sweetshop" created');
    } catch (err) {
      if (err.code === '42P04') {
        console.log('ℹ️  Database "sweetshop" already exists');
      } else {
        throw err;
      }
    }

    await adminClient.end();

    // Now connect to sweetshop database and run schema
    const dbClient = new Client({
      connectionString: process.env.DATABASE_URL || 
                        'postgresql://postgres:password@localhost:5432/sweetshop'
    });

    await dbClient.connect();
    console.log('✅ Connected to sweetshop database');

    // Read and run schema
    const fs = require('fs');
    const path = require('path');
    const schemaPath = path.join(__dirname, '../db/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    await dbClient.query(schema);
    console.log('✅ Schema applied successfully');
    
    await dbClient.end();
    
    console.log('\n🎉 Database setup complete!');
    console.log('\nYou can now start the backend server:');
    console.log('  npm run dev\n');

  } catch (err) {
    console.error('\n❌ Error:', err.message);
    console.error('\nPlease check:');
    console.error('1. PostgreSQL is running');
    console.error('2. DATABASE_URL in .env is correct');
    console.error('3. PostgreSQL credentials are correct\n');
    process.exit(1);
  }
}

setupDatabase();

