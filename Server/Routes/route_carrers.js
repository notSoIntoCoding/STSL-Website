
import express from "express";
import multer from "multer";
import send_email_carrers from "../Controllers/controller_carrers.js"

const router = express.Router();

const allowedMimeTypes = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1
  },
  fileFilter: (req, file, cb) => {
    if (!allowedMimeTypes.includes(file.mimetype)) {
      return cb(new Error("Only PDF, DOC, and DOCX files are allowed."));
    }

    cb(null, true);
  }
});

router.post("/about/carrers",(req, res, next) => {
    upload.single("resume")(req, res, (err) => {
      if (err instanceof multer.MulterError) {
        return res.status(400).json({
          success: false,
          error: err.code === "LIMIT_FILE_SIZE"
            ? "Resume must be 5 MB or smaller."
            : err.message
        });
      }

      if (err) {
        return res.status(400).json({
          success: false,
          error: err.message
        });
      }

      next();
    });
  },
  send_email_carrers
);

export default router;