const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// ==========================================
// 1. STUDENT SERVICES ENDPOINTS
// ==========================================

// GET Student Services (Public)
router.get('/student-corner/services', async (req, res) => {
  try {
    const services = await prisma.studentCornerService.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, services });
  } catch (error) {
    console.error("Fetch student services error:", error);
    return res.status(500).json({ error: "Failed to load student support services." });
  }
});

// GET Single Student Service (Public)
router.get('/student-corner/services/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const service = await prisma.studentCornerService.findUnique({
      where: { id }
    });
    if (!service) {
      return res.status(404).json({ error: "Support service not found." });
    }
    return res.json({ success: true, service });
  } catch (error) {
    console.error("Fetch single service error:", error);
    return res.status(500).json({ error: "Failed to load support service details." });
  }
});

// POST Create Student Service (Admin Only)
router.post('/student-corner/services', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, description, icon, color, features, details, order } = req.body;

    if (!title || !description || !icon || !color) {
      return res.status(400).json({ error: "Title, description, icon name, and color theme are required." });
    }

    const service = await prisma.studentCornerService.create({
      data: {
        id: id || uuidv4(),
        title,
        description,
        icon,
        color,
        features: features || "",
        details: details || "{}",
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, service });
  } catch (error) {
    console.error("Create service error:", error);
    return res.status(500).json({ error: "Failed to create support service." });
  }
});

// PUT Update Student Service (Admin Only)
router.put('/student-corner/services/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon, color, features, details, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (icon !== undefined) data.icon = icon;
    if (color !== undefined) data.color = color;
    if (features !== undefined) data.features = features;
    if (details !== undefined) data.details = details;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.studentCornerService.update({
      where: { id },
      data
    });

    return res.json({ success: true, service: updated });
  } catch (error) {
    console.error("Update service error:", error);
    return res.status(500).json({ error: "Failed to update support service." });
  }
});

// DELETE Student Service (Admin Only)
router.delete('/student-corner/services/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.studentCornerService.delete({ where: { id } });
    return res.json({ success: true, message: "Support service deleted successfully." });
  } catch (error) {
    console.error("Delete service error:", error);
    return res.status(500).json({ error: "Failed to delete support service." });
  }
});

// ==========================================
// 2. FAQ ENDPOINTS
// ==========================================

// GET FAQs (Public)
router.get('/faqs', async (req, res) => {
  try {
    const faqs = await prisma.faq.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, faqs });
  } catch (error) {
    console.error("Fetch FAQs error:", error);
    return res.status(500).json({ error: "Failed to load FAQs." });
  }
});

// POST Create FAQ (Admin Only)
router.post('/faqs', verifyToken, isAdmin, async (req, res) => {
  try {
    const { question, answer, order } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: "Question and answer text are required." });
    }

    const faq = await prisma.faq.create({
      data: {
        id: uuidv4(),
        question,
        answer,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, faq });
  } catch (error) {
    console.error("Create FAQ error:", error);
    return res.status(500).json({ error: "Failed to create FAQ." });
  }
});

// PUT Update FAQ (Admin Only)
router.put('/faqs/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, order } = req.body;

    const data = {};
    if (question !== undefined) data.question = question;
    if (answer !== undefined) data.answer = answer;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.faq.update({
      where: { id },
      data
    });

    return res.json({ success: true, faq: updated });
  } catch (error) {
    console.error("Update FAQ error:", error);
    return res.status(500).json({ error: "Failed to update FAQ." });
  }
});

// DELETE FAQ (Admin Only)
router.delete('/faqs/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.faq.delete({ where: { id } });
    return res.json({ success: true, message: "FAQ deleted successfully." });
  } catch (error) {
    console.error("Delete FAQ error:", error);
    return res.status(500).json({ error: "Failed to delete FAQ." });
  }
});

// ==========================================
// 3. DOWNLOADS / DOCUMENTS ENDPOINTS
// ==========================================

// GET Downloads / Documents (Public, filters by slug if provided)
router.get('/documents', async (req, res) => {
  try {
    const { slug } = req.query;

    if (slug) {
      const document = await prisma.download.findUnique({
        where: { id: slug.toString() }
      });

      if (!document) {
        return res.json({ success: false, found: false });
      }

      return res.json({ success: true, found: true, document });
    }

    const documents = await prisma.download.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, documents });
  } catch (error) {
    console.error("Fetch documents error:", error);
    return res.status(500).json({ error: "Failed to load documents." });
  }
});

// POST Create Download Document (Admin Only)
router.post('/documents', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, type, size, fileUrl, order } = req.body;

    if (!title || !fileUrl) {
      return res.status(400).json({ error: "Document title and file URL are required." });
    }

    const document = await prisma.download.create({
      data: {
        id: id || uuidv4(),
        title,
        type: type || "PDF",
        size: size || "1.0 MB",
        fileUrl,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, document });
  } catch (error) {
    console.error("Create document error:", error);
    return res.status(500).json({ error: "Failed to create document record." });
  }
});

// PUT Update Download Document (Admin Only)
router.put('/documents/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, type, size, fileUrl, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (type !== undefined) data.type = type;
    if (size !== undefined) data.size = size;
    if (fileUrl !== undefined) data.fileUrl = fileUrl;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.download.update({
      where: { id },
      data
    });

    return res.json({ success: true, document: updated });
  } catch (error) {
    console.error("Update document error:", error);
    return res.status(500).json({ error: "Failed to update document record." });
  }
});

// DELETE Download Document (Admin Only)
router.delete('/documents/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.download.delete({ where: { id } });
    return res.json({ success: true, message: "Document record deleted successfully." });
  } catch (error) {
    console.error("Delete document error:", error);
    return res.status(500).json({ error: "Failed to delete document record." });
  }
});

module.exports = router;
