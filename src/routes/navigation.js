const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// 1. GET Navigation menu items (Public)
router.get('/navigation', async (req, res) => {
  try {
    const items = await prisma.navigationItem.findMany({
      where: { parentId: null },
      include: {
        other_NavigationItem: {
          orderBy: { order: 'asc' }
        }
      },
      orderBy: { order: 'asc' }
    });
    
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch navigation error:", error);
    return res.status(500).json({ error: "Failed to load navigation menus." });
  }
});

// 2. GET All Navigation Items (flat list, for admin dropdown selection)
router.get('/navigation/all', verifyToken, isAdmin, async (req, res) => {
  try {
    const items = await prisma.navigationItem.findMany({
      orderBy: [
        { parentId: 'asc' },
        { order: 'asc' }
      ]
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch all navigation error:", error);
    return res.status(500).json({ error: "Failed to load navigation list." });
  }
});

// 3. POST Create Navigation Item (Admin Only)
router.post('/navigation', verifyToken, isAdmin, async (req, res) => {
  try {
    const { title, href, order, parentId } = req.body;

    if (!title || !href) {
      return res.status(400).json({ error: "Title and href are required." });
    }

    const item = await prisma.navigationItem.create({
      data: {
        id: uuidv4(),
        title,
        href,
        order: parseInt(order) || 0,
        parentId: parentId || null
      }
    });

    return res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create navigation error:", error);
    return res.status(500).json({ error: "Failed to create menu item." });
  }
});

// 4. PUT Update Navigation Item (Admin Only)
router.put('/navigation/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, href, order, parentId } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (href !== undefined) data.href = href;
    if (order !== undefined) data.order = parseInt(order) || 0;
    if (parentId !== undefined) data.parentId = parentId || null;

    const updatedItem = await prisma.navigationItem.update({
      where: { id },
      data
    });

    return res.json({ success: true, item: updatedItem });
  } catch (error) {
    console.error("Update navigation error:", error);
    return res.status(500).json({ error: "Failed to update menu item." });
  }
});

// 5. DELETE Navigation Item (Admin Only)
router.delete('/navigation/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    // Delete item (onDelete cascade is handled at DB or Prisma level, but let's make sure children are handled)
    await prisma.navigationItem.delete({
      where: { id }
    });

    return res.json({ success: true, message: "Menu item deleted successfully." });
  } catch (error) {
    console.error("Delete navigation error:", error);
    return res.status(500).json({ error: "Failed to delete menu item." });
  }
});

module.exports = router;
