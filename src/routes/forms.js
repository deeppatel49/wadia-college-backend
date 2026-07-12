const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// ==========================================
// 1. CONTACT INQUIRY ENDPOINTS
// ==========================================

// POST Submit Contact Inquiry (Public)
router.post('/contact', async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: "Name, email, subject, and message are required." });
    }

    // Generate unique Ticket ID
    const ticketId = `TKT-${Math.floor(100000 + Math.random() * 900000)}`;

    const inquiry = await prisma.contactInquiry.create({
      data: {
        id: uuidv4(),
        name,
        email,
        phone: phone || "",
        subject,
        message,
        ticketId
      }
    });

    return res.status(201).json({ success: true, inquiry });
  } catch (error) {
    console.error("Submit inquiry error:", error);
    return res.status(500).json({ error: "Failed to submit inquiry. Please try again." });
  }
});

// GET All Inquiries (Admin Only)
router.get('/inquiries', verifyToken, isAdmin, async (req, res) => {
  try {
    const inquiries = await prisma.contactInquiry.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return res.json({ success: true, inquiries });
  } catch (error) {
    console.error("Fetch inquiries error:", error);
    return res.status(500).json({ error: "Failed to retrieve inquiry logs." });
  }
});

// DELETE Inquiry (Admin Only)
router.delete('/inquiries/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.contactInquiry.delete({
      where: { id }
    });

    return res.json({ success: true, message: "Inquiry log deleted successfully." });
  } catch (error) {
    console.error("Delete inquiry error:", error);
    return res.status(500).json({ error: "Failed to delete inquiry log." });
  }
});

// ==========================================
// 3. PLACEMENT REGISTRATION ENDPOINTS
// ==========================================

// POST Register Student for Placements (Public)
router.post('/placements', async (req, res) => {
  try {
    const { name, email, cgpa, stream, tcs, wipro } = req.body;

    if (!name || !email || !cgpa || !stream) {
      return res.status(400).json({ error: "Student name, email, current CGPA, and stream are required." });
    }

    const registration = await prisma.placementRegistration.create({
      data: {
        id: uuidv4(),
        studentId: name,
        company: tcs ? "TCS" : (wipro ? "Wipro" : "General"),
        phone: email, // Maps email as the locator contact path
        gpa: parseFloat(cgpa) || 7.0
      }
    });

    return res.status(201).json({ success: true, registration });
  } catch (error) {
    console.error("Placement registration error:", error);
    return res.status(500).json({ error: "Database transaction failed during placement registration." });
  }
});

// GET All Placement Registrations (Admin Only)
router.get('/placements', verifyToken, isAdmin, async (req, res) => {
  try {
    const registrations = await prisma.placementRegistration.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return res.json({ success: true, registrations });
  } catch (error) {
    console.error("Fetch placements error:", error);
    return res.status(500).json({ error: "Failed to load placement registrations." });
  }
});

// DELETE Placement Registration (Admin Only)
router.delete('/placements/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.placementRegistration.delete({ where: { id } });
    return res.json({ success: true, message: "Placement registration deleted successfully." });
  } catch (error) {
    console.error("Delete placement error:", error);
    return res.status(500).json({ error: "Failed to delete registration record." });
  }
});

module.exports = router;
