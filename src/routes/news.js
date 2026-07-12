const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// ==========================================
// 1. NEWS & EVENTS ENDPOINTS
// ==========================================

// GET News and Events (Public)
router.get('/news-events', async (req, res) => {
  try {
    const news = await prisma.newsEvent.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, news });
  } catch (error) {
    console.error("Fetch news-events error:", error);
    return res.status(500).json({ error: "Failed to load news timeline." });
  }
});

// GET Single News/Event Item (Public)
router.get('/news-events/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const item = await prisma.newsEvent.findUnique({
      where: { id }
    });

    if (!item) {
      return res.status(404).json({ error: "News event item not found." });
    }

    return res.json({ success: true, news: item });
  } catch (error) {
    console.error("Fetch single news error:", error);
    return res.status(500).json({ error: "Failed to load news event details." });
  }
});

// POST Create News Event (Admin Only)
router.post('/news-events', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, type, title, date, description, order } = req.body;

    if (!title || !date || !description) {
      return res.status(400).json({ error: "Title, event date, and description details are required." });
    }

    const item = await prisma.newsEvent.create({
      data: {
        id: id || uuidv4(),
        type: type || "news",
        title,
        date,
        description,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, news: item });
  } catch (error) {
    console.error("Create news error:", error);
    return res.status(500).json({ error: "Failed to post news/event." });
  }
});

// PUT Update News Event (Admin Only)
router.put('/news-events/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { type, title, date, description, order } = req.body;

    const data = {};
    if (type !== undefined) data.type = type;
    if (title !== undefined) data.title = title;
    if (date !== undefined) data.date = date;
    if (description !== undefined) data.description = description;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.newsEvent.update({
      where: { id },
      data
    });

    return res.json({ success: true, news: updated });
  } catch (error) {
    console.error("Update news error:", error);
    return res.status(500).json({ error: "Failed to update news/event." });
  }
});

// DELETE News Event (Admin Only)
router.delete('/news-events/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.newsEvent.delete({ where: { id } });
    return res.json({ success: true, message: "News event deleted successfully." });
  } catch (error) {
    console.error("Delete news error:", error);
    return res.status(500).json({ error: "Failed to delete news event." });
  }
});

// ==========================================
// 2. TICKER NOTIFICATIONS ENDPOINTS
// ==========================================

// GET Notifications Ticker (Public - returns only active ones)
router.get('/notifications', async (req, res) => {
  try {
    const notifications = await prisma.notification.findMany({
      where: { isActive: true },
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, notifications });
  } catch (error) {
    console.error("Fetch notifications error:", error);
    return res.status(500).json({ error: "Failed to load live notification alerts." });
  }
});

// GET All Notifications Ticker (Admin - returns active and inactive)
router.get('/notifications/all', verifyToken, isAdmin, async (req, res) => {
  try {
    const notifications = await prisma.notification.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, notifications });
  } catch (error) {
    console.error("Fetch all notifications error:", error);
    return res.status(500).json({ error: "Failed to load notification alerts history." });
  }
});

// POST Create Notification (Admin Only)
router.post('/notifications', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, text, type, color, isActive, order } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Notification text content is required." });
    }

    const notification = await prisma.notification.create({
      data: {
        id: id || uuidv4(),
        text,
        type: type || "event",
        color: color || "text-emerald-400",
        isActive: isActive !== undefined ? isActive : true,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, notification });
  } catch (error) {
    console.error("Create notification error:", error);
    return res.status(500).json({ error: "Failed to post notification ticker alert." });
  }
});

// PUT Update Notification (Admin Only)
router.put('/notifications/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { text, type, color, isActive, order } = req.body;

    const data = {};
    if (text !== undefined) data.text = text;
    if (type !== undefined) data.type = type;
    if (color !== undefined) data.color = color;
    if (isActive !== undefined) data.isActive = isActive;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.notification.update({
      where: { id },
      data
    });

    return res.json({ success: true, notification: updated });
  } catch (error) {
    console.error("Update notification error:", error);
    return res.status(500).json({ error: "Failed to update notification ticker alert." });
  }
});

// DELETE Notification (Admin Only)
router.delete('/notifications/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.notification.delete({ where: { id } });
    return res.json({ success: true, message: "Notification alert deleted successfully." });
  } catch (error) {
    console.error("Delete notification error:", error);
    return res.status(500).json({ error: "Failed to delete notification alert." });
  }
});

module.exports = router;
