const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// GET Chatbot Preset Q&As (Public)
router.get('/chatbot-qa', async (req, res) => {
  try {
    const items = await prisma.chatbotQA.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items });
  } catch (error) {
    console.error("Fetch chatbot preset Q&A error:", error);
    return res.status(500).json({ error: "Failed to load suggested chatbot questions." });
  }
});

// POST Create Chatbot Preset Q&A (Admin Only)
router.post('/chatbot-qa', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, question, answer, order } = req.body;

    if (!question || !answer) {
      return res.status(400).json({ error: "Question and Answer response are required." });
    }

    const item = await prisma.chatbotQA.create({
      data: {
        id: id || uuidv4(),
        question,
        answer,
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, item });
  } catch (error) {
    console.error("Create chatbot preset error:", error);
    return res.status(500).json({ error: "Failed to create suggested chatbot question." });
  }
});

// PUT Update Chatbot Preset Q&A (Admin Only)
router.put('/chatbot-qa/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, order } = req.body;

    const data = {};
    if (question !== undefined) data.question = question;
    if (answer !== undefined) data.answer = answer;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updated = await prisma.chatbotQA.update({
      where: { id },
      data
    });

    return res.json({ success: true, item: updated });
  } catch (error) {
    console.error("Update chatbot preset error:", error);
    return res.status(500).json({ error: "Failed to update suggested chatbot question." });
  }
});

// DELETE Chatbot Preset Q&A (Admin Only)
router.delete('/chatbot-qa/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.chatbotQA.delete({ where: { id } });
    return res.json({ success: true, message: "Suggested chatbot question deleted successfully." });
  } catch (error) {
    console.error("Delete chatbot preset error:", error);
    return res.status(500).json({ error: "Failed to delete suggested chatbot question." });
  }
});

module.exports = router;
