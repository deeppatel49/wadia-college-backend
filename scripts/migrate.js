const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

const dropQueries = [
  `DROP TABLE IF EXISTS "FacultyMember" CASCADE`,
  `DROP TABLE IF EXISTS "AcademicProgram" CASCADE`,
  `DROP TABLE IF EXISTS "AboutTab" CASCADE`,
  `DROP TABLE IF EXISTS "ContactInquiry" CASCADE`,
  `DROP TABLE IF EXISTS "CoreValue" CASCADE`,
  `DROP TABLE IF EXISTS "Download" CASCADE`,
  `DROP TABLE IF EXISTS "Faq" CASCADE`,
  `DROP TABLE IF EXISTS "GalleryItem" CASCADE`,
  `DROP TABLE IF EXISTS "GlobalSetting" CASCADE`,
  `DROP TABLE IF EXISTS "HeroSlide" CASCADE`,
  `DROP TABLE IF EXISTS "Inquiry" CASCADE`,
  `DROP TABLE IF EXISTS "NavigationItem" CASCADE`,
  `DROP TABLE IF EXISTS "Notification" CASCADE`,
  `DROP TABLE IF EXISTS "PlacementRegistration" CASCADE`,
  `DROP TABLE IF EXISTS "QuickStat" CASCADE`,
  `DROP TABLE IF EXISTS "SafetyMeasure" CASCADE`,
  `DROP TABLE IF EXISTS "SecurityFeature" CASCADE`,
  `DROP TABLE IF EXISTS "StudentCornerService" CASCADE`,
  `DROP TABLE IF EXISTS "StudentLifeAchievement" CASCADE`,
  `DROP TABLE IF EXISTS "StudentLifeActivity" CASCADE`,
  `DROP TABLE IF EXISTS "StudentLifeFacility" CASCADE`,
  `DROP TABLE IF EXISTS "Testimonial" CASCADE`,
  `DROP TABLE IF EXISTS "User" CASCADE`,
  `DROP TABLE IF EXISTS "VocationalCourse" CASCADE`,
  `DROP TABLE IF EXISTS "WelcomePopup" CASCADE`,
  `DROP TABLE IF EXISTS "ChatbotQA" CASCADE`,
  `DROP TABLE IF EXISTS "NewsEvent" CASCADE`,
  `DROP TABLE IF EXISTS "NepGuideline" CASCADE`
];

const createQueries = [
  `CREATE TABLE "User" (
    "id" TEXT PRIMARY KEY,
    "email" TEXT UNIQUE NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT,
    "role" TEXT NOT NULL DEFAULT 'user',
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "AboutTab" (
    "id" TEXT PRIMARY KEY,
    "key" TEXT UNIQUE NOT NULL,
    "title" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "highlights" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "AcademicProgram" (
    "id" TEXT PRIMARY KEY,
    "faculty" TEXT NOT NULL,
    "college" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "duration" TEXT NOT NULL,
    "level" TEXT NOT NULL,
    "color" TEXT NOT NULL DEFAULT 'from-[#800020] to-[#A02030]',
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "FacultyMember" (
    "id" TEXT PRIMARY KEY,
    "programId" TEXT NOT NULL REFERENCES "AcademicProgram"("id") ON DELETE CASCADE,
    "name" TEXT NOT NULL,
    "designation" TEXT NOT NULL,
    "teaching" TEXT NOT NULL,
    "experience" TEXT NOT NULL,
    "avatar" TEXT NOT NULL,
    "education" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'regular',
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "ContactInquiry" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "ticketId" TEXT UNIQUE NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "CoreValue" (
    "id" TEXT PRIMARY KEY,
    "icon" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "Download" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "type" TEXT NOT NULL DEFAULT 'PDF',
    "size" TEXT NOT NULL,
    "fileUrl" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "Faq" (
    "id" TEXT PRIMARY KEY,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "GalleryItem" (
    "id" TEXT PRIMARY KEY,
    "category" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "imageUrl" TEXT NOT NULL,
    "description" TEXT,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "GlobalSetting" (
    "id" TEXT PRIMARY KEY DEFAULT 'default',
    "collegeName" TEXT NOT NULL DEFAULT 'Vidyamandir Society',
    "subtitle" TEXT NOT NULL DEFAULT 'Est. 1951 | Surat',
    "logoUrl" TEXT NOT NULL DEFAULT '/images/college-logo.jpeg',
    "phone" TEXT NOT NULL DEFAULT '+91-261-2345678',
    "email" TEXT NOT NULL DEFAULT 'info@vidyamandir.edu',
    "address" TEXT NOT NULL DEFAULT 'Athwalines, Surat - 395001, Gujarat',
    "officeHours" TEXT NOT NULL DEFAULT 'Mon-Fri: 9AM - 5PM',
    "facebookUrl" TEXT NOT NULL DEFAULT '#',
    "twitterUrl" TEXT NOT NULL DEFAULT '#',
    "instagramUrl" TEXT NOT NULL DEFAULT '#',
    "youtubeUrl" TEXT NOT NULL DEFAULT '#',
    "linkedinUrl" TEXT NOT NULL DEFAULT '#',
    "admissionStatus" TEXT NOT NULL DEFAULT 'Admission Open 2026-27',
    "seoTitle" TEXT NOT NULL DEFAULT 'Z.F. Wadia Women''s College',
    "seoDescription" TEXT NOT NULL DEFAULT 'Empowering women through quality education since 1951.',
    "seoKeywords" TEXT NOT NULL DEFAULT 'women college, surat, education, NK Jhota',
    "mapEmbedUrl" TEXT NOT NULL DEFAULT 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.0!2d72.83!3d21.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDExJzI0LjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1',
    "virtualTourUrl" TEXT NOT NULL DEFAULT 'https://cdn.pannellum.org/2.5/pannellum.htm?panorama=https://pannellum.org/images/alma.jpg&autoLoad=true',
    "virtualTourDesc" TEXT NOT NULL DEFAULT 'Explore our corridors, lawns, and facilities interactively in high-definition.',
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "HeroSlide" (
    "id" TEXT PRIMARY KEY,
    "slogan" TEXT NOT NULL DEFAULT 'BETTER EDUCATION FOR A BETTER',
    "word" TEXT NOT NULL DEFAULT 'WORLD',
    "title1" TEXT NOT NULL DEFAULT 'Z.F. Wadia',
    "title2" TEXT NOT NULL DEFAULT 'Women''s College',
    "title3" TEXT NOT NULL DEFAULT 'N.K. Jhota College of Commerce & Arts',
    "motto" TEXT NOT NULL DEFAULT 'સ્ત્રીશિક્ષા જગતારિણી',
    "description" TEXT NOT NULL DEFAULT 'Empowering women through quality education since 1951. Premier institution in South Gujarat dedicated to academic excellence.',
    "imageUrl" TEXT NOT NULL DEFAULT 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1600&q=80',
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "Inquiry" (
    "id" TEXT PRIMARY KEY,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "phone" TEXT,
    "subject" TEXT NOT NULL,
    "message" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'unread',
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "NavigationItem" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "href" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "parentId" TEXT REFERENCES "NavigationItem"("id") ON DELETE SET NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "Notification" (
    "id" TEXT PRIMARY KEY,
    "text" TEXT NOT NULL,
    "color" TEXT NOT NULL DEFAULT 'text-[#D4AF37]',
    "type" TEXT NOT NULL DEFAULT 'event',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "PlacementRegistration" (
    "id" TEXT PRIMARY KEY,
    "studentId" TEXT UNIQUE NOT NULL,
    "company" TEXT NOT NULL,
    "phone" TEXT NOT NULL,
    "gpa" DOUBLE PRECISION NOT NULL,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "QuickStat" (
    "id" TEXT PRIMARY KEY,
    "icon" TEXT NOT NULL DEFAULT 'GraduationCap',
    "value" INTEGER NOT NULL DEFAULT 0,
    "suffix" TEXT NOT NULL DEFAULT '',
    "label" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "featured" BOOLEAN NOT NULL DEFAULT false,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "SafetyMeasure" (
    "id" TEXT PRIMARY KEY,
    "icon" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "highlight" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "SecurityFeature" (
    "id" TEXT PRIMARY KEY,
    "icon" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "highlight" TEXT NOT NULL,
    "stat" TEXT NOT NULL,
    "statLabel" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "StudentCornerService" (
    "id" TEXT PRIMARY KEY,
    "icon" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "features" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "details" TEXT NOT NULL DEFAULT '{}',
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "StudentLifeAchievement" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "category" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "StudentLifeActivity" (
    "id" TEXT PRIMARY KEY,
    "icon" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "stats" TEXT NOT NULL,
    "color" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "StudentLifeFacility" (
    "id" TEXT PRIMARY KEY,
    "icon" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "Testimonial" (
    "id" TEXT PRIMARY KEY,
    "avatar" TEXT NOT NULL DEFAULT '👩‍💼',
    "name" TEXT NOT NULL,
    "role" TEXT NOT NULL,
    "company" TEXT NOT NULL,
    "quote" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "VocationalCourse" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "icon" TEXT NOT NULL,
    "features" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "WelcomePopup" (
    "id" TEXT PRIMARY KEY DEFAULT 'default',
    "title" TEXT NOT NULL DEFAULT 'Z.F. Wadia Women''s College',
    "subtitle" TEXT NOT NULL DEFAULT 'Empowering Women Since 1951',
    "imageUrl" TEXT NOT NULL DEFAULT 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "admissionYear" TEXT NOT NULL DEFAULT 'Admission Open 2026-27',
    "linkText1" TEXT NOT NULL DEFAULT 'Admission Form Link',
    "linkUrl1" TEXT NOT NULL DEFAULT '#student-corner',
    "linkText2" TEXT NOT NULL DEFAULT 'Admission Process and Guidelines',
    "linkUrl2" TEXT NOT NULL DEFAULT '#student-corner',
    "linkText3" TEXT NOT NULL DEFAULT 'Scholarship Portals',
    "linkUrl3" TEXT NOT NULL DEFAULT '/student-corner',
    "linkText4" TEXT NOT NULL DEFAULT 'Vocational Skills Center Details',
    "linkUrl4" TEXT NOT NULL DEFAULT '/vocational',
    "ctaText" TEXT NOT NULL DEFAULT 'Apply Now',
    "ctaUrl" TEXT NOT NULL DEFAULT '#student-corner',
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "ChatbotQA" (
    "id" TEXT PRIMARY KEY,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "NewsEvent" (
    "id" TEXT PRIMARY KEY,
    "type" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "date" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE "NepGuideline" (
    "id" TEXT PRIMARY KEY,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  )`
];

async function runMigration() {
  try {
    console.log("⚡ Starting Supabase Schema Migration...");
    
    // Drop existing tables
    console.log("🧹 Dropping existing tables if any...");
    for (const dropQ of dropQueries) {
      await pool.query(dropQ);
    }
    
    // Create new tables
    console.log("🏗️ Creating new database tables...");
    for (const createQ of createQueries) {
      await pool.query(createQ);
    }
    
    console.log("✨ Supabase Schema Migration Completed Successfully!");
  } catch (err) {
    console.error("❌ Migration error occurred:", err);
    process.exit(1);
  } finally {
    await pool.end();
  }
}

runMigration();
