const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// GET Pillar Slides (Public)
router.get('/pillar-slides', async (req, res) => {
  try {
    const slides = await prisma.pillarSlide.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, slides });
  } catch (error) {
    console.error("Fetch pillar-slides error:", error);
    return res.status(500).json({ error: "Failed to load pillars slides." });
  }
});

// POST Create Pillar Slide (Admin Only)
router.post('/pillar-slides', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, tagline, description, accent, image, icon, stat, statLabel, quoteText, features, order } = req.body;

    if (!title || !image) {
      return res.status(400).json({ error: "Title and Image path are required." });
    }

    const slide = await prisma.pillarSlide.create({
      data: {
        id: id || uuidv4(),
        title,
        tagline: tagline || 'SINCE 1951',
        description: description || '',
        accent: accent || '#800020',
        image,
        icon: icon || 'GraduationCap',
        stat: stat || '',
        statLabel: statLabel || '',
        quoteText: quoteText || '',
        features: features || '',
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, slide });
  } catch (error) {
    console.error("Create pillar slide error:", error);
    return res.status(500).json({ error: "Failed to create pillar slide." });
  }
});

// PUT Update Pillar Slide (Admin Only)
router.put('/pillar-slides/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, tagline, description, accent, image, icon, stat, statLabel, quoteText, features, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (tagline !== undefined) data.tagline = tagline;
    if (description !== undefined) data.description = description;
    if (accent !== undefined) data.accent = accent;
    if (image !== undefined) data.image = image;
    if (icon !== undefined) data.icon = icon;
    if (stat !== undefined) data.stat = stat;
    if (statLabel !== undefined) data.statLabel = statLabel;
    if (quoteText !== undefined) data.quoteText = quoteText;
    if (features !== undefined) data.features = features;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.pillarSlide.update({
      where: { id },
      data
    });

    return res.json({ success: true, slide: updated });
  } catch (error) {
    console.error("Update pillar slide error:", error);
    return res.status(500).json({ error: "Failed to update pillar slide." });
  }
});

// DELETE Pillar Slide (Admin Only)
router.delete('/pillar-slides/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.pillarSlide.delete({ where: { id } });
    return res.json({ success: true, message: "Pillar slide deleted successfully." });
  } catch (error) {
    console.error("Delete pillar slide error:", error);
    return res.status(500).json({ error: "Failed to delete pillar slide." });
  }
});

module.exports = router;
