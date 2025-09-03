const multer = require("multer");
const path = require("path");

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) =>
    cb(null, path.join(__dirname, "..", "..", "gallery")),
  filename: (req, file, cb) => {
    const newfilename =
      req.timestamp +
      "_" +
      file.fieldname +
      "_" +
      path.basename(file.originalname);
    cb(null, newfilename);
  },
});

const upload = multer({ storage });

module.exports = upload;
