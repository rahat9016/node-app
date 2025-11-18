import express from 'express';
import { GalleryController } from './gallery.controller';
import { upload } from '../../util/multerConfig';

const router = express.Router();

router.post(
  '/gallery',
  // authenticate,
  // authorize('admin'),
  upload.single('image'),
  GalleryController.createGallery
);
router.get('/gallery', GalleryController.galleryList);
router.get('/gallery-by-category', GalleryController.getGalleryByCategory);
router.patch(
  '/gallery/:id',
  // authenticate,
  upload.single('image'),
  GalleryController.updateGallery
);
router.delete(
  '/gallery/:id',
  // authenticate,
  // authorize('admin'),
  GalleryController.deleteGallery
);

export const GalleryRoutes = router;
