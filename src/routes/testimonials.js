const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// 1. GET Testimonials (Public)
router.get('/testimonials', async (req, res) => {
  try {
    const testimonials = await prisma.testimonial.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return res.json({ success: true, testimonials });
  } catch (error) {
    console.error("Fetch testimonials error:", error);
    return res.status(500).json({ error: "Failed to load testimonials." });
  }
});

// 2. POST Submit Testimonial (Public for submissions)
router.post('/testimonials', async (req, res) => {
  try {
    const { name, role, company, quote, avatar } = req.body;

    if (!name || !role || !company || !quote) {
      return res.status(400).json({ error: "Name, role, organization, and message are required." });
    }

    const testimonial = await prisma.testimonial.create({
      data: {
        id: uuidv4(),
        name,
        role,
        company,
        quote,
        avatar: avatar || "👩‍💼"
      }
    });

    return res.status(201).json({ success: true, testimonial });
  } catch (error) {
    console.error("Create testimonial error:", error);
    return res.status(500).json({ error: "Failed to submit testimonial." });
  }
});

// 3. PUT Edit Testimonial (Admin Only)
router.put('/testimonials/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { name, role, company, quote, avatar } = req.body;

    const data = {};
    if (name !== undefined) data.name = name;
    if (role !== undefined) data.role = role;
    if (company !== undefined) data.company = company;
    if (quote !== undefined) data.quote = quote;
    if (avatar !== undefined) data.avatar = avatar;

    const updatedTestimonial = await prisma.testimonial.update({
      where: { id },
      data
    });

    return res.json({ success: true, testimonial: updatedTestimonial });
  } catch (error) {
    console.error("Update testimonial error:", error);
    return res.status(500).json({ error: "Failed to update testimonial." });
  }
});

// 4. DELETE Testimonial (Admin Only)
router.delete('/testimonials/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.testimonial.delete({
      where: { id }
    });

    return res.json({ success: true, message: "Testimonial deleted successfully." });
  } catch (error) {
    console.error("Delete testimonial error:", error);
    return res.status(500).json({ error: "Failed to delete testimonial." });
  }
});

module.exports = router;
