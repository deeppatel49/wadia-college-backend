const { Pool } = require('pg');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

async function main() {
  console.log("Connecting to PostgreSQL...");
  const client = await pool.connect();
  
  try {
    console.log("Checking and creating 'HeritageMilestone' table...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS "HeritageMilestone" (
        "id" TEXT PRIMARY KEY,
        "year" TEXT NOT NULL,
        "period" TEXT NOT NULL,
        "title" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "stats" TEXT NOT NULL,
        "statsLabel" TEXT NOT NULL,
        "quote" TEXT NOT NULL,
        "color" TEXT NOT NULL,
        "image" TEXT NOT NULL,
        "features" TEXT NOT NULL,
        "order" INTEGER NOT NULL DEFAULT 0,
        "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Table 'HeritageMilestone' verified/created.");

    // Check count of records
    const { rows } = await client.query('SELECT COUNT(*) FROM "HeritageMilestone"');
    const count = parseInt(rows[0].count, 10);
    console.log(`Current records count in 'HeritageMilestone': ${count}`);

    if (count === 0) {
      console.log("Seeding default heritage milestones...");
      const defaultMilestones = [
        {
          year: '1951',
          period: 'FOUNDATION ERA',
          title: 'Inception of Vidyamandir Society',
          description: 'Established with the pioneer vision of educating women in South Gujarat, breaking traditional barriers to open paths of high-quality literacy.',
          stats: '1st Women\'s Center',
          statsLabel: 'In South Gujarat',
          quote: "Our founders laid the cornerstone of regional progress, believing that educating a woman elevates the entire society.",
          color: '#800020',
          image: '/images/timeline_1951.png',
          features: 'Pioneer Women Education; Charitable Trust Foundation; Historic Surat Campus',
          order: 0
        },
        {
          year: '1972',
          period: 'ACADEMIC DIVERSIFICATION',
          title: 'Dedication of N.K. Jhota College',
          description: 'Commerce and arts departments were consolidated under a purpose-built campus in Athwalines, introducing structured banking and accountancy degrees.',
          stats: '500+ Students',
          statsLabel: 'Enrolled Year One',
          quote: "Diversifying pathways opened up avenues for young women to enter corporate and administrative sectors.",
          color: '#1B365D',
          image: '/images/timeline_1972.png',
          features: 'Dedicated Commerce Wing; Surat University Affiliation; Banking Curricula Introduced',
          order: 1
        },
        {
          year: '2003',
          period: 'SKILL ACCELERATION',
          title: 'Launch of Vocational Studios',
          description: 'Created hands-on studios for Fashion Design, Cosmetology, and Computer Applications to complement degrees with practical job skills.',
          stats: '100% Practical',
          statsLabel: 'Studio Access Labs',
          quote: "Fostering entrepreneurial skills directly inside the academic curriculum to encourage female startup founders.",
          color: '#008080',
          image: '/images/timeline_2003.png',
          features: 'Fashion Design Workshop; Cosmetology Practice Labs; Tech Skills Certification',
          order: 2
        },
        {
          year: '2026',
          period: 'MODERN INNOVATION',
          title: 'NAAC Grade A & Smart Campus',
          description: 'Equipped with smart multimedia classrooms, digital research libraries, active placement cells, and recognized as a benchmark institution.',
          stats: '15k+ Alumnae',
          statsLabel: 'Global Network',
          quote: "Leading regional benchmarks in tech-integrated collegiate governance and creative stream specializations.",
          color: '#D4AF37',
          image: '/images/timeline_2026.png',
          features: 'Grade A Certification; Interactive Smart Classes; Active Corporate Placements',
          order: 3
        }
      ];

      for (const ms of defaultMilestones) {
        const id = uuidv4();
        await client.query(`
          INSERT INTO "HeritageMilestone" ("id", "year", "period", "title", "description", "stats", "statsLabel", "quote", "color", "image", "features", "order")
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        `, [
          id, ms.year, ms.period, ms.title, ms.description, ms.stats,
          ms.statsLabel, ms.quote, ms.color, ms.image, ms.features, ms.order
        ]);
      }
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
