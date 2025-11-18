import express from 'express';
import { upload } from '../../util/multerConfig';
import { AdmissionNoticeController } from './admission-notice.controller';

const router = express.Router();

router.post(
  '/notice',
  // authenticate,
  // authorize('admin'),
  upload.single('image'),
  AdmissionNoticeController.createAdmissionNotice
);
router.get('/notice', AdmissionNoticeController.admissionNoticeList);
router.patch(
  '/notice/:id',
  // authenticate,
  upload.single('image'),
  AdmissionNoticeController.updateAdmissionNotice
);
router.delete(
  '/notice/:id',
  // authenticate,
  // authorize('admin'),
  AdmissionNoticeController.deleteAdmissionNotice
);

export const admissionNoticeRoutes = router;
