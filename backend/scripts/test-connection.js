// Test database connection and help set up .env
const { Client } = require('pg');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(prompt) {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function testConnection() {
  console.log('🔍 Testing PostgreSQL Connection\n');

  const password = await question('Enter your PostgreSQL password for user "postgres": ');
  
  const testClient = new Client({
    host: 'localhost',
    port: 5432,
    user: 'postgres',
    password: password,
    database: 'postgres'
  });

  try {
    await testClient.connect();
    console.log('\n✅ Connection successful!\n');
    
    // Check if sweetshop database exists
    const dbCheck = await testClient.query(
      "SELECT 1 FROM pg_database WHERE datname = 'sweetshop'"
    );
    
    if (dbCheck.rows.length === 0) {
      console.log('Creating sweetshop database...');
      await testClient.query('CREATE DATABASE sweetshop');
      console.log('✅ Database created');
    } else {
      console.log('ℹ️  Database "sweetshop" already exists');
    }
    
    await testClient.end();

    // Now connect to sweetshop and run schema
    const dbClient = new Client({
      host: 'localhost',
      port: 5432,
      user: 'postgres',
      password: password,
      database: 'sweetshop'
    });

    await dbClient.connect();
    console.log('✅ Connected to sweetshop database');

    // Run schema
    const fs = require('fs');
    const path = require('path');
    const schemaPath = path.join(__dirname, '../db/schema.sql');
    const schema = fs.readFileSync(schemaPath, 'utf8');

    await dbClient.query(schema);
    console.log('✅ Schema applied successfully');
    
    await dbClient.end();

    // Update .env file
    const envPath = path.join(__dirname, '../.env');
    const envContent = `DATABASE_URL=postgresql://postgres:${password}@localhost:5432/sweetshop
PORT=4000
JWT_SECRET=your-secret-key-change-this-in-production
`;

    fs.writeFileSync(envPath, envContent);
    console.log('\n✅ Updated backend/.env file with correct password');
    console.log('\n🎉 Database setup complete!');
    console.log('\nYou can now start the backend server:');
    console.log('  npm run dev\n');

  } catch (err) {
    console.error('\n❌ Connection failed:', err.message);
    console.error('\nPlease check:');
    console.error('1. PostgreSQL is running');
    console.error('2. The password is correct');
    console.error('3. User "postgres" has permission to create databases\n');
  }

  rl.close();
}

testConnection();

