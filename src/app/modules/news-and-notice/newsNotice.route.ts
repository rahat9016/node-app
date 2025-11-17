import express from 'express';
import { upload } from '../../util/multerConfig';
import { NewsNoticeController } from './newsNotice.controller';

const router = express.Router();

router.post(
  '/',
  // authenticate,
  // authorize('admin'),
  upload.single('image'),
  NewsNoticeController.createNewsNotice
);
router.get('/', NewsNoticeController.getNewsNoticeList);
router.get(
  '/:id',
  NewsNoticeController.getNewsNoticeById
);

router.patch(
  '/:id',
  // authenticate,
  upload.single('image'),
  NewsNoticeController.updateNewsNotice
);
router.delete(
  '/:id',
  // authenticate,
  // authorize('admin'),
  NewsNoticeController.deleteNewsNotice
);

export const NewAndNoticeRoutes = router;
