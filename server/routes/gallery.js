const express = require("express");
const router = express.Router();
const upload = require("../utils/upload");
const timestamp = require("../utils/timestamp");

router.post(
  "/upload",
  timestamp,
  upload.fields([
    { name: "primary", maxCount: 1 },
    { name: "detail", maxCount: 5 },
  ]),
  (req, res) => {
    try {
      const primary = req.files.primary?.[0].filename || null;
      const detail = req.files.detail?.map((file) => file.filename) || [];

      const saniPrimary = primary ? encodeURIComponent(primary) : null;
      const saniDetail = detail.map((filename) => encodeURIComponent(filename));

      res.json({
        message: "Files uploaded successfully",
        primary: saniPrimary,
        detail: saniDetail,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
