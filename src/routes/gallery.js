const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// 1. GET Gallery Items (Public)
router.get('/gallery', async (req, res) => {
  try {
    const items = await prisma.galleryItem.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch gallery error:", error);
    return res.status(500).json({ error: "Failed to load gallery items." });
  }
});

// 2. GET Single Gallery Item (Public)
router.get('/gallery/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const item = await prisma.galleryItem.findUnique({
      where: { id }
    });

    if (!item) {
      return res.status(404).json({ error: "Gallery item not found." });
    }

    return res.json({ success: true, item });
  } catch (error) {
    console.error("Fetch single gallery error:", error);
    return res.status(500).json({ error: "Failed to load gallery item details." });
  }
});

// 3. POST Create Gallery Item (Admin Only)
router.post('/gallery', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, category, title, imageUrl, description, order } = req.body;

    if (!category || !title || !imageUrl) {
      return res.status(400).json({ error: "Category, title, and image URL are required." });
    }

    const item = await prisma.galleryItem.create({
      data: {
        id: id || uuidv4(),
        category,
        title,
        imageUrl,
        description: description || "",
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create gallery item error:", error);
    return res.status(500).json({ error: "Failed to create gallery item." });
  }
});

// 4. PUT Update Gallery Item (Admin Only)
router.put('/gallery/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { category, title, imageUrl, description, order } = req.body;

    const data = {};
    if (category !== undefined) data.category = category;
    if (title !== undefined) data.title = title;
    if (imageUrl !== undefined) data.imageUrl = imageUrl;
    if (description !== undefined) data.description = description;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.galleryItem.update({
      where: { id },
      data
    });

    return res.json({ success: true, item: updated });
  } catch (error) {
    console.error("Update gallery error:", error);
    return res.status(500).json({ error: "Failed to update gallery item." });
  }
});

// 5. DELETE Gallery Item (Admin Only)
router.delete('/gallery/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.galleryItem.delete({ where: { id } });
    return res.json({ success: true, message: "Gallery item deleted successfully." });
  } catch (error) {
    console.error("Delete gallery error:", error);
    return res.status(500).json({ error: "Failed to delete gallery item." });
  }
});

module.exports = router;
