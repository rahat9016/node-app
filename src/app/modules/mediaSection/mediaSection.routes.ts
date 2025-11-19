import express from 'express';
import { upload } from '../../util/multerConfig';
import { MediaSectionController } from './mediaSection.controller';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
const router = express.Router();

router.post(
  '/',
  authenticate,
  authorize('admin'),
  upload.single('media'),
  MediaSectionController.createMediaSection
);
router.get('/', MediaSectionController.getAllMediaSections);
router.get('/:id', MediaSectionController.getMediaSectionById);
router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  MediaSectionController.deleteMediaSection
);

export const mediaSectionRoutes = router;
