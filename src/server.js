const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Initialize Express App
const app = express();
const PORT = process.env.PORT || 5000;

// Import Routers
const authRouter = require('./routes/auth');
const settingsRouter = require('./routes/settings');
const navigationRouter = require('./routes/navigation');
const testimonialsRouter = require('./routes/testimonials');
const academicsRouter = require('./routes/academics');
const contentRouter = require('./routes/content');
const studentCornerRouter = require('./routes/studentCorner');
const studentLifeRouter = require('./routes/studentLife');
const formsRouter = require('./routes/forms');
const newsRouter = require('./routes/news');
const galleryRouter = require('./routes/gallery');
const heroRouter = require('./routes/hero');
const uploadRouter = require('./routes/upload');
const chatRouter = require('./routes/chat');
const chatbotRouter = require('./routes/chatbot');
const pillarsRouter = require('./routes/pillars');
const hero3dRouter = require('./routes/hero3d');
const milestonesRouter = require('./routes/milestones');

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Ensure uploads directory exists and serve it statically
const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}
app.use('/uploads', express.static(uploadsDir));

// Ensure public directory exists and serve it statically at /admin
const publicDir = path.join(__dirname, '..', 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
}
app.use('/admin', express.static(publicDir));

// Register API Routers directly under /api
app.use('/api/auth', authRouter);
app.use('/api', authRouter);
app.use('/api', settingsRouter);
app.use('/api', navigationRouter);
app.use('/api', testimonialsRouter);
app.use('/api', academicsRouter);
app.use('/api', contentRouter);
app.use('/api', studentCornerRouter);
app.use('/api', studentLifeRouter);
app.use('/api', formsRouter);
app.use('/api', newsRouter);
app.use('/api', galleryRouter);
app.use('/api', heroRouter);
app.use('/api', uploadRouter);
app.use('/api', chatRouter);
app.use('/api', chatbotRouter);
app.use('/api', pillarsRouter);
app.use('/api', hero3dRouter);
app.use('/api', milestonesRouter);

// Base API Route
app.get('/', (req, res) => {
  res.json({
    status: "online",
    message: "ZF Wadia Women's College REST API Backend is fully operational.",
    version: "1.0.0",
    database: "Supabase PostgreSQL",
    engine: "Express.js/Node.js"
  });
});

app.get('/api', (req, res) => {
  res.json({
    status: "online",
    message: "Welcome to the ZFW REST API console. Endpoints are mounted under their respective resource nodes.",
    documentation: "/api/endpoints"
  });
});

// Endpoints directory index
app.get('/api/endpoints', (req, res) => {
  res.json({
    auth: ["POST /api/auth/login", "POST /api/auth/register", "GET /api/auth/me", "GET /api/users", "PUT /api/users/:id", "DELETE /api/users/:id"],
    settings: ["GET /api/settings", "PUT /api/settings", "GET /api/welcome-popup", "PUT /api/welcome-popup"],
    navigation: ["GET /api/navigation", "GET /api/navigation/all", "POST /api/navigation", "PUT /api/navigation/:id", "DELETE /api/navigation/:id"],
    testimonials: ["GET /api/testimonials", "POST /api/testimonials", "PUT /api/testimonials/:id", "DELETE /api/testimonials/:id"],
    academics: ["GET /api/programs", "POST /api/programs", "PUT /api/programs/:id", "DELETE /api/programs/:id", "GET /api/courses", "POST /api/courses", "PUT /api/courses/:id", "DELETE /api/courses/:id", "GET /api/faculty", "POST /api/faculty", "PUT /api/faculty/:id", "DELETE /api/faculty/:id"],
    content: ["GET /api/content/about-tabs", "POST /api/content/about-tabs", "PUT /api/content/about-tabs/:id", "DELETE /api/content/about-tabs/:id", "GET /api/content/core-values", "POST /api/content/core-values", "PUT /api/content/core-values/:id", "DELETE /api/content/core-values/:id", "GET /api/content/safety-measures", "POST /api/content/safety-measures", "PUT /api/content/safety-measures/:id", "DELETE /api/content/safety-measures/:id", "GET /api/content/security-features", "POST /api/content/security-features", "PUT /api/content/security-features/:id", "DELETE /api/content/security-features/:id"],
    studentCorner: ["GET /api/student-corner/services", "POST /api/student-corner/services", "PUT /api/student-corner/services/:id", "DELETE /api/student-corner/services/:id", "GET /api/faqs", "POST /api/faqs", "PUT /api/faqs/:id", "DELETE /api/faqs/:id", "GET /api/documents", "POST /api/documents", "PUT /api/documents/:id", "DELETE /api/documents/:id"],
    studentLife: ["GET /api/student-life/achievements", "POST /api/student-life/achievements", "PUT /api/student-life/achievements/:id", "DELETE /api/student-life/achievements/:id", "GET /api/student-life/activities", "POST /api/student-life/activities", "PUT /api/student-life/activities/:id", "DELETE /api/student-life/activities/:id", "GET /api/student-life/facilities", "POST /api/student-life/facilities", "PUT /api/student-life/facilities/:id", "DELETE /api/student-life/facilities/:id"],
    forms: ["POST /api/contact", "GET /api/inquiries", "DELETE /api/inquiries/:id", "POST /api/placements", "GET /api/placements", "DELETE /api/placements/:id"],
    news: ["GET /api/news-events", "GET /api/news-events/:id", "POST /api/news-events", "PUT /api/news-events/:id", "DELETE /api/news-events/:id", "GET /api/notifications", "GET /api/notifications/all", "POST /api/notifications", "PUT /api/notifications/:id", "DELETE /api/notifications/:id"],
    gallery: ["GET /api/gallery", "GET /api/gallery/:id", "POST /api/gallery", "PUT /api/gallery/:id", "DELETE /api/gallery/:id"],
    hero: ["GET /api/hero-slides", "POST /api/hero-slides", "PUT /api/hero-slides/:id", "DELETE /api/hero-slides/:id", "GET /api/quick-stats", "POST /api/quick-stats", "PUT /api/quick-stats/:id", "DELETE /api/quick-stats/:id"],
    upload: ["POST /api/upload"],
    chat: ["POST /api/chat", "GET /api/chatbot-qa", "POST /api/chatbot-qa", "PUT /api/chatbot-qa/:id", "DELETE /api/chatbot-qa/:id"]
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Express global unhandled exception:", err.message, err.stack);
  res.status(500).json({
    error: "Internal server error occurred.",
    message: err.message
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Express server running on port ${PORT}`);
  console.log(`📂 Static files directory: ${uploadsDir}`);
});
