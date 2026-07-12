const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// GET Hero3D settings (Public)
router.get('/hero3d', async (req, res) => {
  try {
    let settings = await prisma.hero3D.findUnique({
      where: { id: 'default' }
    });

    if (!settings) {
      settings = await prisma.hero3D.create({
        data: {
          id: 'default',
          motto: 'સ્ત્રીશિક્ષા જગતારિણી',
          slogan: 'Vidyamandir Society',
          title1: 'Z.F. Wadia',
          title2: "Women's College",
          title3: '& N.K. Jhota College of Commerce & Arts',
          description: "Empowering women through quality education since 1951. Premier institution in South Gujarat dedicated to academic excellence.",
          imageUrl: '/images/hero-bg.png',
          node1: 'B.Com Admissions',
          node2: 'B.A. Arts & Literature',
          node3: 'Fashion Designing',
          node4: 'Vocational Courses'
        }
      });
    }

    return res.json({ success: true, settings });
  } catch (error) {
    console.error("Fetch hero3D settings error:", error);
    return res.status(500).json({ error: "Failed to load 3D Hero banner settings." });
  }
});

// PUT Update Hero3D settings (Admin Only)
router.put('/hero3d', verifyToken, isAdmin, async (req, res) => {
  try {
    const updated = await prisma.hero3D.upsert({
      where: { id: 'default' },
      update: req.body,
      create: {
        id: 'default',
        motto: req.body.motto || 'સ્ત્રીશિક્ષા જગતારિણી',
        slogan: req.body.slogan || 'Vidyamandir Society',
        title1: req.body.title1 || 'Z.F. Wadia',
        title2: req.body.title2 || "Women's College",
        title3: req.body.title3 || '& N.K. Jhota College of Commerce & Arts',
        description: req.body.description || "Empowering women through quality education since 1951. Premier institution in South Gujarat dedicated to academic excellence.",
        imageUrl: req.body.imageUrl || '/images/hero-bg.png',
        node1: req.body.node1 || 'B.Com Admissions',
        node2: req.body.node2 || 'B.A. Arts & Literature',
        node3: req.body.node3 || 'Fashion Designing',
        node4: req.body.node4 || 'Vocational Courses'
      }
    });

    return res.json({ success: true, settings: updated });
  } catch (error) {
    console.error("Update hero3D settings error:", error);
    return res.status(500).json({ error: "Failed to update 3D Hero banner settings." });
  }
});

module.exports = router;
