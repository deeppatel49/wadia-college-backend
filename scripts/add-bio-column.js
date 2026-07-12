const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function main() {
  console.log("⚡ Adding 'bio' column to 'FacultyMember' table in Supabase...");
  const query = `ALTER TABLE "FacultyMember" ADD COLUMN IF NOT EXISTS "bio" TEXT;`;
  await pool.query(query);
  console.log("✨ Column 'bio' successfully added!");
}

main()
  .catch(err => {
    console.error("❌ Error adding column:", err);
  })
  .finally(() => {
    pool.end();
  });
