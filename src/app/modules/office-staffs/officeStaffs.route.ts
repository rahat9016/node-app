import express from 'express';
import { upload } from '../../util/multerConfig';
import { OfficeStaffController } from './officeStaffs.controller';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';

const router = express.Router();

router.post(
  '/',
  authenticate,
  authorize('admin'),
  upload.single('image'),
  OfficeStaffController.createOfficeStaff
);
router.get('/', OfficeStaffController.getOfficeStaffList);
router.get('/:id', OfficeStaffController.getOfficeStaffById);

router.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  upload.single('image'),
  OfficeStaffController.updateOfficeStaff
);
router.delete(
  '/:id',
  authenticate,
  authorize('admin'),
  OfficeStaffController.deleteOfficeStaff
);

export const OfficeStaffRoutes = router;
