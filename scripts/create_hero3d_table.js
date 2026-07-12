const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function main() {
  console.log("Connecting to PostgreSQL...");
  const client = await pool.connect();
  
  try {
    console.log("Checking and creating 'Hero3D' table...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS "Hero3D" (
        "id" TEXT PRIMARY KEY DEFAULT 'default',
        "motto" TEXT NOT NULL DEFAULT 'સ્ત્રીશિક્ષા જગતારિણી',
        "slogan" TEXT NOT NULL DEFAULT 'Vidyamandir Society',
        "title1" TEXT NOT NULL DEFAULT 'Z.F. Wadia',
        "title2" TEXT NOT NULL DEFAULT 'Women''s College',
        "title3" TEXT NOT NULL DEFAULT '& N.K. Jhota College of Commerce & Arts',
        "description" TEXT NOT NULL DEFAULT 'Empowering women through quality education since 1951. Premier institution in South Gujarat dedicated to academic excellence.',
        "imageUrl" TEXT NOT NULL DEFAULT '/images/hero-bg.png',
        "node1" TEXT NOT NULL DEFAULT 'B.Com Admissions',
        "node2" TEXT NOT NULL DEFAULT 'B.A. Arts & Literature',
        "node3" TEXT NOT NULL DEFAULT 'Fashion Designing',
        "node4" TEXT NOT NULL DEFAULT 'Vocational Courses',
        "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Table 'Hero3D' verified/created.");

    // Check if default row exists
    const { rows } = await client.query('SELECT COUNT(*) FROM "Hero3D" WHERE "id" = \'default\'');
    const count = parseInt(rows[0].count, 10);
    console.log(`Current default rows count in 'Hero3D': ${count}`);

    if (count === 0) {
      console.log("Inserting default 3D Hero configuration...");
      await client.query(`
        INSERT INTO "Hero3D" ("id", "motto", "slogan", "title1", "title2", "title3", "description", "imageUrl", "node1", "node2", "node3", "node4")
        VALUES (
          'default',
          'સ્ત્રીશિક્ષા જગતારિણી',
          'Vidyamandir Society',
          'Z.F. Wadia',
          'Women''s College',
          '& N.K. Jhota College of Commerce & Arts',
          'Empowering women through quality education since 1951. Premier institution in South Gujarat dedicated to academic excellence.',
          '/images/hero-bg.png',
          'B.Com Admissions',
          'B.A. Arts & Literature',
          'Fashion Designing',
          'Vocational Courses'
        )
      `);
      console.log("Seeding completed successfully.");
    }
  } catch (err) {
    console.error("Migration/Seeding failed:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

main();
