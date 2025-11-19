import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import validateRequest from '../../middlewares/validateRequest';

import { noticeController } from './notice.controller';
import { groupValidation } from './notice.validation';

const router = express.Router();

router.post(
  '/',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.noticeFormSchema),
  noticeController.noticeCreate
);
router.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  // validateRequest(groupValidation.noticeFormSchema),
  noticeController.noticeUpdate
);
router.get('/', noticeController.noticeList);
router.delete('/:id', noticeController.noticeDelete);
router.get('/:id', noticeController.noticeGetById);

export const noticeRoutes = router;
