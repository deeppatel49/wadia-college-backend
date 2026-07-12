const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// ==========================================
// 1. HERO SLIDES ENDPOINTS
// ==========================================

// GET Hero Slides (Public)
router.get('/hero-slides', async (req, res) => {
  try {
    const slides = await prisma.heroSlide.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, slides });
  } catch (error) {
    console.error("Fetch hero-slides error:", error);
    return res.status(500).json({ error: "Failed to load hero banner slides." });
  }
});

// POST Create Hero Slide (Admin Only)
router.post('/hero-slides', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, slogan, word, title1, title2, title3, motto, description, imageUrl, order } = req.body;

    if (!imageUrl) {
      return res.status(400).json({ error: "Hero slide background image URL is required." });
    }

    const slide = await prisma.heroSlide.create({
      data: {
        id: id || uuidv4(),
        slogan: slogan || "BETTER EDUCATION FOR A BETTER",
        word: word || "WORLD",
        title1: title1 || "Z.F. Wadia",
        title2: title2 || "Women's College",
        title3: title3 || "N.K. Jhota College of Commerce & Arts",
        motto: motto || "સ્ત્રીશિક્ષા જગતારિણી",
        description: description || "Empowering women through quality education since 1951.",
        imageUrl,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, slide });
  } catch (error) {
    console.error("Create hero slide error:", error);
    return res.status(500).json({ error: "Failed to create hero banner slide." });
  }
});

// PUT Update Hero Slide (Admin Only)
router.put('/hero-slides/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { slogan, word, title1, title2, title3, motto, description, imageUrl, order } = req.body;

    const data = {};
    if (slogan !== undefined) data.slogan = slogan;
    if (word !== undefined) data.word = word;
    if (title1 !== undefined) data.title1 = title1;
    if (title2 !== undefined) data.title2 = title2;
    if (title3 !== undefined) data.title3 = title3;
    if (motto !== undefined) data.motto = motto;
    if (description !== undefined) data.description = description;
    if (imageUrl !== undefined) data.imageUrl = imageUrl;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.heroSlide.update({
      where: { id },
      data
    });

    return res.json({ success: true, slide: updated });
  } catch (error) {
    console.error("Update hero slide error:", error);
    return res.status(500).json({ error: "Failed to update hero banner slide." });
  }
});

// DELETE Hero Slide (Admin Only)
router.delete('/hero-slides/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.heroSlide.delete({ where: { id } });
    return res.json({ success: true, message: "Hero slide deleted successfully." });
  } catch (error) {
    console.error("Delete hero slide error:", error);
    return res.status(500).json({ error: "Failed to delete hero banner slide." });
  }
});

// ==========================================
// 2. QUICK STATS ENDPOINTS
// ==========================================

// GET Quick Stats (Public)
router.get('/quick-stats', async (req, res) => {
  try {
    const stats = await prisma.quickStat.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, stats });
  } catch (error) {
    console.error("Fetch quick-stats error:", error);
    return res.status(500).json({ error: "Failed to load counter statistics." });
  }
});

// POST Create Quick Stat (Admin Only)
router.post('/quick-stats', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, icon, value, suffix, label, description, featured, order } = req.body;

    if (!value || !label || !description) {
      return res.status(400).json({ error: "Counter value, display label, and short description are required." });
    }

    const stat = await prisma.quickStat.create({
      data: {
        id: id || uuidv4(),
        icon: icon || "GraduationCap",
        value: parseInt(value),
        suffix: suffix || "",
        label,
        description,
        featured: featured !== undefined ? featured : false,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, stat });
  } catch (error) {
    console.error("Create quick stat error:", error);
    return res.status(500).json({ error: "Failed to create counter statistic." });
  }
});

// PUT Update Quick Stat (Admin Only)
router.put('/quick-stats/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { icon, value, suffix, label, description, featured, order } = req.body;

    const data = {};
    if (icon !== undefined) data.icon = icon;
    if (value !== undefined) data.value = parseInt(value);
    if (suffix !== undefined) data.suffix = suffix;
    if (label !== undefined) data.label = label;
    if (description !== undefined) data.description = description;
    if (featured !== undefined) data.featured = featured;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.quickStat.update({
      where: { id },
      data
    });

    return res.json({ success: true, stat: updated });
  } catch (error) {
    console.error("Update quick stat error:", error);
    return res.status(500).json({ error: "Failed to update counter statistic." });
  }
});

// DELETE Quick Stat (Admin Only)
router.delete('/quick-stats/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.quickStat.delete({ where: { id } });
    return res.json({ success: true, message: "Counter statistic deleted successfully." });
  } catch (error) {
    console.error("Delete quick stat error:", error);
    return res.status(500).json({ error: "Failed to delete counter statistic." });
  }
});

module.exports = router;
