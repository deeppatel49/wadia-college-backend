const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');

const router = express.Router();

// 1. GET Settings (Public)
router.get('/settings', async (req, res) => {
  try {
    let settings = await prisma.globalSetting.findUnique({
      where: { id: 'default' }
    });

    if (!settings) {
      // Fallback fallback seed if row missing
      settings = await prisma.globalSetting.create({
        data: {
          id: 'default',
          collegeName: "Vidyamandir Society",
          subtitle: "Est. 1951 | Surat",
          logoUrl: "/images/college-logo.jpeg",
          phone: "+91-261-2345678",
          email: "info@vidyamandir.edu",
          address: "Athwalines, Surat - 395001, Gujarat",
          officeHours: "Mon-Fri: 9AM - 5PM",
          facebookUrl: "#",
          twitterUrl: "#",
          instagramUrl: "#",
          youtubeUrl: "#",
          linkedinUrl: "#",
          admissionStatus: "Admission Open 2026-27",
          seoTitle: "Z.F. Wadia Women's College",
          seoDescription: "Empowering women through quality education since 1951.",
          seoKeywords: "women college, surat, education, NK Jhota"
        }
      });
    }

    return res.json({ success: true, settings });
  } catch (error) {
    console.error("Fetch settings error:", error);
    return res.status(500).json({ error: "Failed to load global website settings." });
  }
});

// 2. PUT Settings (Admin Only)
router.put('/settings', verifyToken, isAdmin, async (req, res) => {
  try {
    const updatedSettings = await prisma.globalSetting.upsert({
      where: { id: 'default' },
      update: req.body,
      create: {
        id: 'default',
        collegeName: req.body.collegeName || "Vidyamandir Society",
        subtitle: req.body.subtitle || "Est. 1951 | Surat",
        logoUrl: req.body.logoUrl || "/images/college-logo.jpeg",
        phone: req.body.phone || "+91-261-2345678",
        email: req.body.email || "info@vidyamandir.edu",
        address: req.body.address || "Athwalines, Surat - 395001, Gujarat",
        officeHours: req.body.officeHours || "Mon-Fri: 9AM - 5PM",
        facebookUrl: req.body.facebookUrl || "#",
        twitterUrl: req.body.twitterUrl || "#",
        instagramUrl: req.body.instagramUrl || "#",
        youtubeUrl: req.body.youtubeUrl || "#",
        linkedinUrl: req.body.linkedinUrl || "#",
        admissionStatus: req.body.admissionStatus || "Admission Open 2026-27",
        seoTitle: req.body.seoTitle || "Z.F. Wadia Women's College",
        seoDescription: req.body.seoDescription || "Empowering women through quality education since 1951.",
        seoKeywords: req.body.seoKeywords || "women college, surat, education, NK Jhota",
        mapEmbedUrl: req.body.mapEmbedUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3720.0!2d72.83!3d21.19!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDExJzI0LjAiTiA3MsKwNDknNDguMCJF!5e0!3m2!1sen!2sin!4v1",
        virtualTourUrl: req.body.virtualTourUrl || "https://cdn.pannellum.org/2.5/pannellum.htm?panorama=https://pannellum.org/images/alma.jpg&autoLoad=true",
        virtualTourDesc: req.body.virtualTourDesc || "Explore our corridors, lawns, and facilities interactively in high-definition."
      }
    });

    return res.json({ success: true, settings: updatedSettings });
  } catch (error) {
    console.error("Update settings error:", error);
    return res.status(500).json({ error: "Failed to update global website settings." });
  }
});

// 3. GET Welcome Popup (Public)
router.get('/welcome-popup', async (req, res) => {
  try {
    let popup = await prisma.welcomePopup.findUnique({
      where: { id: 'default' }
    });

    if (!popup) {
      popup = await prisma.welcomePopup.create({
        data: {
          id: 'default',
          title: "Z.F. Wadia Women's College",
          subtitle: "Empowering Women Since 1951",
          imageUrl: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85",
          isActive: true,
          admissionYear: "Admission Open 2026-27",
          linkText1: "Admission Form Link",
          linkUrl1: "#student-corner",
          linkText2: "Admission Process and Guidelines",
          linkUrl2: "#student-corner",
          linkText3: "Scholarship Portals",
          linkUrl3: "/student-corner#scholarships",
          linkText4: "Vocational Courses",
          linkUrl4: "/vocational"
        }
      });
    }

    return res.json({ success: true, popup });
  } catch (error) {
    console.error("Fetch welcome-popup error:", error);
    return res.status(500).json({ error: "Failed to load welcome poster content." });
  }
});

// 4. PUT Welcome Popup (Admin Only)
router.put('/welcome-popup', verifyToken, isAdmin, async (req, res) => {
  try {
    const updatedPopup = await prisma.welcomePopup.upsert({
      where: { id: 'default' },
      update: req.body,
      create: {
        id: 'default',
        title: req.body.title || "Z.F. Wadia Women's College",
        subtitle: req.body.subtitle || "",
        imageUrl: req.body.imageUrl || "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1100&q=85",
        isActive: req.body.isActive !== undefined ? req.body.isActive : true,
        admissionYear: req.body.admissionYear || "Admission Open 2026-27",
        linkText1: req.body.linkText1 || "",
        linkUrl1: req.body.linkUrl1 || "",
        linkText2: req.body.linkText2 || "",
        linkUrl2: req.body.linkUrl2 || "",
        linkText3: req.body.linkText3 || "",
        linkUrl3: req.body.linkUrl3 || "",
        linkText4: req.body.linkText4 || "",
        linkUrl4: req.body.linkUrl4 || "",
        ctaText: req.body.ctaText || "",
        ctaUrl: req.body.ctaUrl || ""
      }
    });

    return res.json({ success: true, popup: updatedPopup });
  } catch (error) {
    console.error("Update welcome-popup error:", error);
    return res.status(500).json({ error: "Failed to update welcome poster content." });
  }
});

module.exports = router;
