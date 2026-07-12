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
    console.log("Checking and creating 'PillarSlide' table...");
    await client.query(`
      CREATE TABLE IF NOT EXISTS "PillarSlide" (
        "id" TEXT PRIMARY KEY,
        "title" TEXT NOT NULL,
        "tagline" TEXT NOT NULL,
        "description" TEXT NOT NULL,
        "accent" TEXT NOT NULL,
        "image" TEXT NOT NULL,
        "icon" TEXT NOT NULL,
        "stat" TEXT NOT NULL,
        "statLabel" TEXT NOT NULL,
        "quoteText" TEXT NOT NULL,
        "features" TEXT NOT NULL,
        "order" INTEGER NOT NULL DEFAULT 0,
        "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("Table 'PillarSlide' verified/created.");

    // Check count of records
    const { rows } = await client.query('SELECT COUNT(*) FROM "PillarSlide"');
    const count = parseInt(rows[0].count, 10);
    console.log(`Current records count in 'PillarSlide': ${count}`);

    if (count === 0) {
      console.log("Seeding default pillars slides...");
      const defaultSlides = [
        {
          title: 'Academic Legacy & Heritage',
          tagline: 'SINCE 1951',
          description: 'Empowering generations of women through academic excellence, intellectual liberty, and character development in Surat.',
          accent: '#800020',
          image: '/images/legacy_heritage.png',
          icon: 'GraduationCap',
          stat: '75+',
          statLabel: 'Years of Trust',
          quoteText: 'Nurturing intellect and character since our historic foundation.',
          features: 'Accredited Curricula; Expert Faculty Council; Rich Library Archives',
          order: 0
        },
        {
          title: 'NAAC Accredited Excellence',
          tagline: 'ACADEMIC RIGOR',
          description: 'Consistently recognized for top-tier academic governance, research publications, and state-of-the-art multimedia classrooms.',
          accent: '#1B365D',
          image: '/images/accredited_excellence.png',
          icon: 'Award',
          stat: 'Grade A',
          statLabel: 'NAAC Certified',
          quoteText: 'Setting higher standards in regional education benchmarks.',
          features: 'AI-Enabled Classrooms; Advanced Research Labs; Quality Audits Complied',
          order: 1
        },
        {
          title: 'Vocational & Skills Studio',
          tagline: 'CAREER BLUEPRINTS',
          description: 'Bridging classrooms and industry with hands-on studios for Fashion Design, Cosmetology, and Computer Applications.',
          accent: '#008080',
          image: '/images/skills_studio.png',
          icon: 'Briefcase',
          stat: '98%',
          statLabel: 'Placement Rate',
          quoteText: 'Translating learning potential into professional milestones.',
          features: 'Live Design Labs; Corporate Collaborations; Placement Cell Links',
          order: 2
        },
        {
          title: 'Holistic Student Development',
          tagline: 'BEYOND TEXTBOOKS',
          description: 'Fostering socially responsible citizens through structured NCC drills, rural development NSS drives, and state sports.',
          accent: '#D4AF37',
          image: '/images/student_development.png',
          icon: 'Sparkles',
          stat: '15k+',
          statLabel: 'Global Alumnae',
          quoteText: 'Building socially responsible and active global leaders.',
          features: 'NCC & NSS Badges; Championship Sports Arena; Youth Art Festivals',
          order: 3
        }
      ];

      for (const slide of defaultSlides) {
        const id = uuidv4();
        await client.query(`
          INSERT INTO "PillarSlide" ("id", "title", "tagline", "description", "accent", "image", "icon", "stat", "statLabel", "quoteText", "features", "order")
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
        `, [
          id, slide.title, slide.tagline, slide.description, slide.accent,
          slide.image, slide.icon, slide.stat, slide.statLabel, slide.quoteText,
          slide.features, slide.order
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
