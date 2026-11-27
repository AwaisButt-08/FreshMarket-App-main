import multer from "multer";

// Store uploaded image in memory
const storage = multer.memoryStorage();

// Allowed image types
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

// Check uploaded image type
const fileFilter = (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, PNG, and WebP images are allowed"));
  }
};

// Configure multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: fileFilter
});

// Export upload middleware
export const uploadProductImage = upload.single("image");