import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import validateRequest from '../../middlewares/validateRequest';

import { noticeController } from './notice.controller';
import { groupValidation } from './notice.validation';

const router = express.Router();

router.post(
  '/notice',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.noticeFormSchema),
  noticeController.noticeCreate
);
router.patch(
  '/notice/:id',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.noticeFormSchema),
  noticeController.noticeUpdate
);
router.get('/notice', noticeController.noticeList);
router.delete('/notice/:id', noticeController.noticeDelete);
router.get('/notice/:id', noticeController.noticeGetById);

export const noticeRoutes = router;
