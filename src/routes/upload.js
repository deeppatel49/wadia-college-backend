const express = require('express');
const { verifyToken, isAdmin } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// POST /upload (Admin only)
router.post('/upload', verifyToken, isAdmin, upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded or invalid file type." });
    }

    // Serve relative URL path
    const fileUrl = `/uploads/${req.file.filename}`;

    return res.json({
      success: true,
      message: "File uploaded successfully.",
      fileUrl: fileUrl,
      fileName: req.file.filename,
      fileSize: `${(req.file.size / (1024 * 1024)).toFixed(2)} MB`
    });

  } catch (error) {
    console.error("File upload route error:", error);
    return res.status(500).json({ error: "Failed to upload file." });
  }
});

module.exports = router;
