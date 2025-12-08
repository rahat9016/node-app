import express from 'express';
import { upload } from '../../util/multerConfig';
import { SchoolNoticeController } from './school-notice.controller';

const router = express.Router();

router.post(
  '/school-notice',
  // authenticate,
  // authorize('admin'),
  upload.single('file'),
  SchoolNoticeController.createSchoolNotice
);
router.get('/school-notice', SchoolNoticeController.noticeList);
// router.get('/gallery-by-category', GalleryController.getGalleryByCategory);
// router.patch(
//   '/gallery/:id',
//   authenticate,
//   authorize('admin'),
//   upload.single('image'),
//   GalleryController.updateGallery
// );
router.delete(
  '/school-notice/:id',
  // authenticate,
  // authorize('admin'),
  SchoolNoticeController.deleteSchoolNotice
);
router.get("/school-notice/download/:id", SchoolNoticeController.downloadSchoolNoticeFile);

export const SchoolNoticeRoutes = router;
