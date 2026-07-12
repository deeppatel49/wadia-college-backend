const express = require('express');
const prisma = require('../config/db');
const { verifyToken, isAdmin } = require('../middleware/auth');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// ==========================================
// 1. ACADEMIC PROGRAMS ENDPOINTS
// ==========================================

// GET Academic Programs (Public)
router.get('/programs', async (req, res) => {
  try {
    const programs = await prisma.academicProgram.findMany({
      orderBy: [
        { faculty: 'asc' },
        { order: 'asc' }
      ]
    });
    return res.json({ success: true, programs });
  } catch (error) {
    console.error("Fetch programs error:", error);
    return res.status(500).json({ error: "Failed to load academic programs." });
  }
});

// POST Create Academic Program (Admin Only)
router.post('/programs', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, faculty, college, name, duration, level, color, order } = req.body;

    if (!faculty || !college || !name || !duration || !level) {
      return res.status(400).json({ error: "Faculty, college, course name, duration, and degree level are required." });
    }

    const program = await prisma.academicProgram.create({
      data: {
        id: id || uuidv4(),
        faculty,
        college,
        name,
        duration,
        level,
        color: color || "from-[#800020] to-[#A02030]",
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, program });
  } catch (error) {
    console.error("Create program error:", error);
    return res.status(500).json({ error: "Failed to create academic program." });
  }
});

// PUT Update Academic Program (Admin Only)
router.put('/programs/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { faculty, college, name, duration, level, color, order } = req.body;

    const data = {};
    if (faculty !== undefined) data.faculty = faculty;
    if (college !== undefined) data.college = college;
    if (name !== undefined) data.name = name;
    if (duration !== undefined) data.duration = duration;
    if (level !== undefined) data.level = level;
    if (color !== undefined) data.color = color;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updatedProgram = await prisma.academicProgram.update({
      where: { id },
      data
    });

    return res.json({ success: true, program: updatedProgram });
  } catch (error) {
    console.error("Update program error:", error);
    return res.status(500).json({ error: "Failed to update academic program." });
  }
});

// DELETE Academic Program (Admin Only)
router.delete('/programs/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.academicProgram.delete({
      where: { id }
    });

    return res.json({ success: true, message: "Academic program deleted successfully." });
  } catch (error) {
    console.error("Delete program error:", error);
    return res.status(500).json({ error: "Failed to delete academic program." });
  }
});

// ==========================================
// 2. VOCATIONAL COURSES ENDPOINTS
// ==========================================

// GET Vocational Courses (Public)
router.get('/courses', async (req, res) => {
  try {
    const courses = await prisma.vocationalCourse.findMany({
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, courses });
  } catch (error) {
    console.error("Fetch courses error:", error);
    return res.status(500).json({ error: "Failed to load vocational courses." });
  }
});

// POST Create Vocational Course (Admin Only)
router.post('/courses', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, title, description, icon, features, order } = req.body;

    if (!title || !description || !icon) {
      return res.status(400).json({ error: "Title, description, and icon are required." });
    }

    const course = await prisma.vocationalCourse.create({
      data: {
        id: id || uuidv4(),
        title,
        description,
        icon,
        features: features || "",
        order: parseInt(order) || 0
      }
    });

    return res.status(201).json({ success: true, course });
  } catch (error) {
    console.error("Create course error:", error);
    return res.status(500).json({ error: "Failed to create vocational course." });
  }
});

// PUT Update Vocational Course (Admin Only)
router.put('/courses/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, icon, features, order } = req.body;

    const data = {};
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (icon !== undefined) data.icon = icon;
    if (features !== undefined) data.features = features;
    if (order !== undefined) data.order = parseInt(order) || 0;

    const updatedCourse = await prisma.vocationalCourse.update({
      where: { id },
      data
    });

    return res.json({ success: true, course: updatedCourse });
  } catch (error) {
    console.error("Update course error:", error);
    return res.status(500).json({ error: "Failed to update vocational course." });
  }
});

// DELETE Vocational Course (Admin Only)
router.delete('/courses/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.vocationalCourse.delete({
      where: { id }
    });

    return res.json({ success: true, message: "Vocational course deleted successfully." });
  } catch (error) {
    console.error("Delete course error:", error);
    return res.status(500).json({ error: "Failed to delete vocational course." });
  }
});

// ==========================================
// 3. FACULTY PROFILES ENDPOINTS
// ==========================================

// GET Faculty Members (Public)
router.get('/faculty', async (req, res) => {
  try {
    const { programId } = req.query;
    const where = {};
    if (programId) {
      where.programId = programId;
    }
    const faculty = await prisma.facultyMember.findMany({
      where,
      orderBy: { order: 'asc' }
    });
    return res.json({ success: true, items: faculty });
  } catch (error) {
    console.error("Fetch faculty error:", error);
    return res.status(500).json({ error: "Failed to load faculty profiles." });
  }
});

// POST Create Faculty Member (Admin Only)
router.post('/faculty', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id, programId, name, designation, teaching, experience, avatar, education, type, order, bio } = req.body;

    if (!programId || !name || !designation || !teaching || !experience || !avatar || !education) {
      return res.status(400).json({ error: "All faculty fields (programId, name, designation, teaching, experience, avatar, education) are required." });
    }

    const faculty = await prisma.facultyMember.create({
      data: {
        id: id || uuidv4(),
        programId,
        name,
        designation,
        teaching,
        experience,
        avatar,
        education,
        type: type || 'regular',
        order: parseInt(order) || 0,
        bio: bio || null
      }
    });

    return res.status(201).json({ success: true, faculty });
  } catch (error) {
    console.error("Create faculty error:", error);
    return res.status(500).json({ error: "Failed to create faculty profile." });
  }
});

// PUT Update Faculty Member (Admin Only)
router.put('/faculty/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { programId, name, designation, teaching, experience, avatar, education, type, order, bio } = req.body;

    const data = {};
    if (programId !== undefined) data.programId = programId;
    if (name !== undefined) data.name = name;
    if (designation !== undefined) data.designation = designation;
    if (teaching !== undefined) data.teaching = teaching;
    if (experience !== undefined) data.experience = experience;
    if (avatar !== undefined) data.avatar = avatar;
    if (education !== undefined) data.education = education;
    if (type !== undefined) data.type = type;
    if (order !== undefined) data.order = parseInt(order) || 0;
    if (bio !== undefined) data.bio = bio;

    const updatedFaculty = await prisma.facultyMember.update({
      where: { id },
      data
    });

    return res.json({ success: true, faculty: updatedFaculty });
  } catch (error) {
    console.error("Update faculty error:", error);
    return res.status(500).json({ error: "Failed to update faculty profile." });
  }
});

// DELETE Faculty Member (Admin Only)
router.delete('/faculty/:id', verifyToken, isAdmin, async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.facultyMember.delete({
      where: { id }
    });

    return res.json({ success: true, message: "Faculty profile deleted successfully." });
  } catch (error) {
    console.error("Delete faculty error:", error);
    return res.status(500).json({ error: "Failed to delete faculty profile." });
  }
});

module.exports = router;
