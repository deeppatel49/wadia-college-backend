const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// GET Heritage Milestones (Public)
router.get('/milestones', async (req, res) => {
  try {
    const items = await prisma.heritageMilestone.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch heritage-milestones error:", error);
    return res.status(500).json({ error: "Failed to load heritage milestones." });
  }
});

// POST Create Milestone (Admin Only)
router.post('/milestones', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, year, period, title, description, stats, statsLabel, quote, color, image, features, order } = req.body;

    if (!year || !title || !image) {
      return res.status(400).json({ error: "Year, Title, and Image are required." });
    }

    const milestone = await prisma.heritageMilestone.create({
      data: {
        id: id || uuidv4(),
        year,
        period: period || '',
        title,
        description: description || '',
        stats: stats || '',
        statsLabel: statsLabel || '',
        quote: quote || '',
        color: color || '#800020',
        image,
        features: features || '',
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, milestone });
  } catch (error) {
    console.error("Create milestone error:", error);
    return res.status(500).json({ error: "Failed to create milestone." });
  }
});

// PUT Update Milestone (Admin Only)
router.put('/milestones/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { year, period, title, description, stats, statsLabel, quote, color, image, features, order } = req.body;

    const data = {};
    if (year !== undefined) data.year = year;
    if (period !== undefined) data.period = period;
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (stats !== undefined) data.stats = stats;
    if (statsLabel !== undefined) data.statsLabel = statsLabel;
    if (quote !== undefined) data.quote = quote;
    if (color !== undefined) data.color = color;
    if (image !== undefined) data.image = image;
    if (features !== undefined) data.features = features;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.heritageMilestone.update({
      where: { id },
      data
    });

    return res.json({ success: true, milestone: updated });
  } catch (error) {
    console.error("Update milestone error:", error);
    return res.status(500).json({ error: "Failed to update milestone." });
  }
});

// DELETE Milestone (Admin Only)
router.delete('/milestones/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.heritageMilestone.delete({ where: { id } });
    return res.json({ success: true, message: "Heritage milestone deleted successfully." });
  } catch (error) {
    console.error("Delete milestone error:", error);
    return res.status(500).json({ error: "Failed to delete heritage milestone." });
  }
});

module.exports = router;
