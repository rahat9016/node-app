import fs from 'fs';
import multer from 'multer';
import path from 'path';

const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

export const getUploadsPath = (filename?: string): string => {
  const basePath = path.join(process.cwd(), 'public', 'uploads');
  return filename ? path.join(basePath, filename) : basePath;
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, `image-${uniqueSuffix}${path.extname(file.originalname)}`);
  },
});

export const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      'image/jpeg',
      'image/jpg',
      'image/png',
      'image/gif',
      'application/pdf',
    ];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG, PNG, GIF files are allowed!'));
    }
  },
});

export const deleteImage = (filename?: string): boolean => {
  if (!filename) return false;

  try {
    const fullPath = getUploadsPath(filename);

    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
      console.log('Successfully deleted file:', fullPath);
      return true;
    } else {
      console.warn('File not found for deletion:', fullPath);
      return false;
    }
  } catch (err) {
    console.error('Error deleting file:', err);
    return false;
  }
};
