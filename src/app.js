import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { uploadImageToS3, createPresignedUploadUrl } from './s3.js';

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  }
});

app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running'
  });
});

app.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Image file is required. Use field name: image'
      });
    }

    const result = await uploadImageToS3(req.file);

    return res.status(201).json({
      success: true,
      message: 'Image uploaded successfully',
      data: result
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Upload failed'
    });
  }
});

app.post('/presigned-url', async (req, res) => {
  try {
    const { fileName, contentType } = req.body;

    if (!fileName || !contentType) {
      return res.status(400).json({
        success: false,
        message: 'fileName and contentType are required'
      });
    }

    if (!contentType.startsWith('image/')) {
      return res.status(400).json({
        success: false,
        message: 'Only image content types are allowed'
      });
    }

    const result = await createPresignedUploadUrl({ fileName, contentType });

    return res.json({
      success: true,
      data: result
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Failed to create presigned URL'
    });
  }
});

app.use((error, req, res, next) => {
  return res.status(400).json({
    success: false,
    message: error.message || 'Bad request'
  });
});

export default app;
