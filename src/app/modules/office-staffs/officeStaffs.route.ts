import express from 'express';
import { upload } from '../../util/multerConfig';
import { OfficeStaffController } from './officeStaffs.controller';

const router = express.Router();

router.post(
  '/',
  // authenticate,
  // authorize('admin'),
  upload.single('image'),
  OfficeStaffController.createOfficeStaff
);
router.get('/', OfficeStaffController.getOfficeStaffList);
router.get(
  '/:id',
  OfficeStaffController.getOfficeStaffById
);

router.patch(
  '/:id',
  // authenticate,
  upload.single('image'),
  OfficeStaffController.updateOfficeStaff
);
router.delete(
  '/:id',
  // authenticate,
  // authorize('admin'),
  OfficeStaffController.deleteOfficeStaff
);

export const OfficeStaffRoutes = router;
