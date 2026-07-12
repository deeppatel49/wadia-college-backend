const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// ==========================================
// 1. ACHIEVEMENTS ENDPOINTS
// ==========================================

// GET Achievements (Public)
router.get('/student-life/achievements', async (req, res) => {
  try {
    const items = await prisma.studentLifeAchievement.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, achievements: items });
  } catch (error) {
    console.error("Fetch achievements error:", error);
    return res.status(500).json({ error: "Failed to load achievements." });
  }
});

// POST Create Achievement (Admin Only)
router.post('/student-life/achievements', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, year, category, order } = req.body;

    if (!title || !year || !category) {
      return res.status(400).json({ error: "Title, year, and category are required." });
    }

    const item = await prisma.studentLifeAchievement.create({
      data: {
        id: id || uuidv4(),
        title,
        year,
        category,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, achievement: item });
  } catch (error) {
    console.error("Create achievement error:", error);
    return res.status(500).json({ error: "Failed to create achievement." });
  }
});

// PUT Update Achievement (Admin Only)
router.put('/student-life/achievements/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, year, category, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (year !== undefined) data.year = year;
    if (category !== undefined) data.category = category;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.studentLifeAchievement.update({
      where: { id },
      data
    });

    return res.json({ success: true, achievement: updated });
  } catch (error) {
    console.error("Update achievement error:", error);
    return res.status(500).json({ error: "Failed to update achievement." });
  }
});

// DELETE Achievement (Admin Only)
router.delete('/student-life/achievements/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.studentLifeAchievement.delete({ where: { id } });
    return res.json({ success: true, message: "Achievement deleted successfully." });
  } catch (error) {
    console.error("Delete achievement error:", error);
    return res.status(500).json({ error: "Failed to delete achievement." });
  }
});

// ==========================================
// 2. ACTIVITIES ENDPOINTS
// ==========================================

// GET Activities (Public)
router.get('/student-life/activities', async (req, res) => {
  try {
    const items = await prisma.studentLifeActivity.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, activities: items });
  } catch (error) {
    console.error("Fetch activities error:", error);
    return res.status(500).json({ error: "Failed to load campus activities." });
  }
});

// POST Create Activity (Admin Only)
router.post('/student-life/activities', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, description, icon, stats, color, order } = req.body;

    if (!title || !description || !icon || !stats || !color) {
      return res.status(400).json({ error: "Title, description, icon, stat counts, and theme color are required." });
    }

    const item = await prisma.studentLifeActivity.create({
      data: {
        id: id || uuidv4(),
        title,
        description,
        icon,
        stats,
        color,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, activity: item });
  } catch (error) {
    console.error("Create activity error:", error);
    return res.status(500).json({ error: "Failed to create activity." });
  }
});

// PUT Update Activity (Admin Only)
router.put('/student-life/activities/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon, stats, color, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (icon !== undefined) data.icon = icon;
    if (stats !== undefined) data.stats = stats;
    if (color !== undefined) data.color = color;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.studentLifeActivity.update({
      where: { id },
      data
    });

    return res.json({ success: true, activity: updated });
  } catch (error) {
    console.error("Update activity error:", error);
    return res.status(500).json({ error: "Failed to update activity." });
  }
});

// DELETE Activity (Admin Only)
router.delete('/student-life/activities/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.studentLifeActivity.delete({ where: { id } });
    return res.json({ success: true, message: "Activity deleted successfully." });
  } catch (error) {
    console.error("Delete activity error:", error);
    return res.status(500).json({ error: "Failed to delete activity." });
  }
});

// ==========================================
// 3. FACILITIES ENDPOINTS
// ==========================================

// GET Facilities (Public)
router.get('/student-life/facilities', async (req, res) => {
  try {
    const items = await prisma.studentLifeFacility.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, facilities: items });
  } catch (error) {
    console.error("Fetch facilities error:", error);
    return res.status(500).json({ error: "Failed to load campus facilities." });
  }
});

// POST Create Facility (Admin Only)
router.post('/student-life/facilities', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, icon, title, description, order } = req.body;

    if (!title || !description || !icon) {
      return res.status(400).json({ error: "Title, description, and icon are required." });
    }

    const item = await prisma.studentLifeFacility.create({
      data: {
        id: id || uuidv4(),
        icon,
        title,
        description,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, facility: item });
  } catch (error) {
    console.error("Create facility error:", error);
    return res.status(500).json({ error: "Failed to create facility." });
  }
});

// PUT Update Facility (Admin Only)
router.put('/student-life/facilities/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { icon, title, description, order } = req.body;

    const data = {};
    if (icon !== undefined) data.icon = icon;
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.studentLifeFacility.update({
      where: { id },
      data
    });

    return res.json({ success: true, facility: updated });
  } catch (error) {
    console.error("Update facility error:", error);
    return res.status(500).json({ error: "Failed to update facility." });
  }
});

// DELETE Facility (Admin Only)
router.delete('/student-life/facilities/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.studentLifeFacility.delete({ where: { id } });
    return res.json({ success: true, message: "Facility deleted successfully." });
  } catch (error) {
    console.error("Delete facility error:", error);
    return res.status(500).json({ error: "Failed to delete facility." });
  }
});

module.exports = router;
