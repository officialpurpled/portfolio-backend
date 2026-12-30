const path = require("path");
const multer = require("multer");
const cloudinary = require("../config/cloudinary");

const storage = multer.memoryStorage()

const fileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("image/")) {
    cb(null, true);
  } else {
    cb(new Error("Only images allowed"), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 4 * 1024 * 1024 },
  fileFilter
});

const storeProjectImage = (req, res, next) => {
  upload.single('poster')(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'File size should not exceed 4MB'
        });
      }

      if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({
          success: false,
          message: 'Too many files uploaded'
        });
      }

      return res.status(400).json({
        success: false,
        message: err.message || 'Error uploading file'
      });
    }

    next();
  })
}
const storeUserImage = (req, res, next) => {
  upload.single('avatar')(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({
          success: false,
          message: 'File size should not exceed 4MB'
        });
      }

      if (err.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({
          success: false,
          message: 'Too many files uploaded'
        });
      }

      return res.status(400).json({
        success: false,
        message: err.message || 'Error uploading file'
      });
    }

    next();
  })
}


const uploadImage = (file, filename) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: `portfolio`,
        public_id: `${filename}-${Date.now()}`,
        chunk_size: 1 * 1024 * 1024
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );

    stream.end(file.buffer)
  });
}

module.exports = { storeUserImage, storeProjectImage, uploadImage };
