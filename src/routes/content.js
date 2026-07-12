const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// ==========================================
// 1. ABOUT TABS ENDPOINTS
// ==========================================

// GET About Tabs (Public)
router.get('/content/about-tabs', async (req, res) => {
  try {
    const items = await prisma.aboutTab.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch about-tabs error:", error);
    return res.status(500).json({ error: "Failed to load about tabs content." });
  }
});

// POST Create About Tab (Admin Only)
router.post('/content/about-tabs', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, key, title, icon, content, highlights, order } = req.body;

    if (!key || !title || !content) {
      return res.status(400).json({ error: "Tab key, title, and content details are required." });
    }

    const item = await prisma.aboutTab.create({
      data: {
        id: id || uuidv4(),
        key,
        title,
        icon: icon || "",
        content,
        highlights: highlights || "",
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create about-tab error:", error);
    return res.status(500).json({ error: "Failed to create about tab." });
  }
});

// PUT Update About Tab (Admin Only)
router.put('/content/about-tabs/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { key, title, icon, content, highlights, order } = req.body;

    const data = {};
    if (key !== undefined) data.key = key;
    if (title !== undefined) data.title = title;
    if (icon !== undefined) data.icon = icon;
    if (content !== undefined) data.content = content;
    if (highlights !== undefined) data.highlights = highlights;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.aboutTab.update({
      where: { id },
      data
    });

    return res.json({ success: true, item: updated });
  } catch (error) {
    console.error("Update about-tab error:", error);
    return res.status(500).json({ error: "Failed to update about tab." });
  }
});

// DELETE About Tab (Admin Only)
router.delete('/content/about-tabs/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.aboutTab.delete({ where: { id } });
    return res.json({ success: true, message: "About tab deleted successfully." });
  } catch (error) {
    console.error("Delete about-tab error:", error);
    return res.status(500).json({ error: "Failed to delete about tab." });
  }
});

// ==========================================
// 2. CORE VALUES ENDPOINTS
// ==========================================

// GET Core Values (Public)
router.get('/content/core-values', async (req, res) => {
  try {
    const items = await prisma.coreValue.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch core-values error:", error);
    return res.status(500).json({ error: "Failed to load core values." });
  }
});

// POST Create Core Value (Admin Only)
router.post('/content/core-values', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, description, icon, order } = req.body;

    if (!title || !description || !icon) {
      return res.status(400).json({ error: "Title, description, and icon are required." });
    }

    const item = await prisma.coreValue.create({
      data: {
        id: id || uuidv4(),
        title,
        description,
        icon,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create core-value error:", error);
    return res.status(500).json({ error: "Failed to create core value." });
  }
});

// PUT Update Core Value (Admin Only)
router.put('/content/core-values/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (icon !== undefined) data.icon = icon;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.coreValue.update({
      where: { id },
      data
    });

    return res.json({ success: true, item: updated });
  } catch (error) {
    console.error("Update core-value error:", error);
    return res.status(500).json({ error: "Failed to update core value." });
  }
});

// DELETE Core Value (Admin Only)
router.delete('/content/core-values/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.coreValue.delete({ where: { id } });
    return res.json({ success: true, message: "Core value deleted successfully." });
  } catch (error) {
    console.error("Delete core-value error:", error);
    return res.status(500).json({ error: "Failed to delete core value." });
  }
});

// ==========================================
// 3. SAFETY MEASURES ENDPOINTS
// ==========================================

// GET Safety Measures (Public)
router.get('/content/safety-measures', async (req, res) => {
  try {
    const items = await prisma.safetyMeasure.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch safety-measures error:", error);
    return res.status(500).json({ error: "Failed to load safety measures." });
  }
});

// POST Create Safety Measure (Admin Only)
router.post('/content/safety-measures', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, text, icon, highlight, order } = req.body;

    if (!text || !icon) {
      return res.status(400).json({ error: "Safety measure text and icon are required." });
    }

    const item = await prisma.safetyMeasure.create({
      data: {
        id: id || uuidv4(),
        text,
        icon,
        highlight: highlight || "",
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create safety-measure error:", error);
    return res.status(500).json({ error: "Failed to create safety measure." });
  }
});

// PUT Update Safety Measure (Admin Only)
router.put('/content/safety-measures/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { text, icon, highlight, order } = req.body;

    const data = {};
    if (text !== undefined) data.text = text;
    if (icon !== undefined) data.icon = icon;
    if (highlight !== undefined) data.highlight = highlight;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.safetyMeasure.update({
      where: { id },
      data
    });

    return res.json({ success: true, item: updated });
  } catch (error) {
    console.error("Update safety-measure error:", error);
    return res.status(500).json({ error: "Failed to update safety measure." });
  }
});

// DELETE Safety Measure (Admin Only)
router.delete('/content/safety-measures/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.safetyMeasure.delete({ where: { id } });
    return res.json({ success: true, message: "Safety measure deleted successfully." });
  } catch (error) {
    console.error("Delete safety-measure error:", error);
    return res.status(500).json({ error: "Failed to delete safety measure." });
  }
});

// ==========================================
// 4. SECURITY FEATURES ENDPOINTS
// ==========================================

// GET Security Features (Public)
router.get('/content/security-features', async (req, res) => {
  try {
    const items = await prisma.securityFeature.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch security-features error:", error);
    return res.status(500).json({ error: "Failed to load security features." });
  }
});

// POST Create Security Feature (Admin Only)
router.post('/content/security-features', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, description, icon, highlight, stat, statLabel, color, order } = req.body;

    if (!title || !description || !icon || !stat || !statLabel) {
      return res.status(400).json({ error: "Title, description, icon, statistics value, and status label are required." });
    }

    const item = await prisma.securityFeature.create({
      data: {
        id: id || uuidv4(),
        title,
        description,
        icon,
        highlight: highlight || "",
        stat,
        statLabel,
        color: color || "#800020",
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create security-feature error:", error);
    return res.status(500).json({ error: "Failed to create security feature." });
  }
});

// PUT Update Security Feature (Admin Only)
router.put('/content/security-features/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon, highlight, stat, statLabel, color, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (icon !== undefined) data.icon = icon;
    if (highlight !== undefined) data.highlight = highlight;
    if (stat !== undefined) data.stat = stat;
    if (statLabel !== undefined) data.statLabel = statLabel;
    if (color !== undefined) data.color = color;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.securityFeature.update({
      where: { id },
      data
    });

    return res.json({ success: true, item: updated });
  } catch (error) {
    console.error("Update security-feature error:", error);
    return res.status(500).json({ error: "Failed to update security feature." });
  }
});

// DELETE Security Feature (Admin Only)
router.delete('/content/security-features/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.securityFeature.delete({ where: { id } });
    return res.json({ success: true, message: "Security feature deleted successfully." });
  } catch (error) {
    console.error("Delete security-feature error:", error);
    return res.status(500).json({ error: "Failed to delete security feature." });
  }
});

module.exports = router;
