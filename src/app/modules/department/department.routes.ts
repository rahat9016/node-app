import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import validateRequest from '../../middlewares/validateRequest';

import { departmentController } from './department.controller';
import { groupValidation } from './department.validation';

const router = express.Router();

router.post(
  '/department',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.departmentFormSchema),
  departmentController.departmentCreate
);
router.patch(
  '/department/:id',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.departmentFormSchema),
  departmentController.departmentUpdate
);
router.get('/department', departmentController.departmentList);
router.delete('/department/:id', departmentController.departmentDelete);
router.get('/department/:id', departmentController.departmentGetById);

export const departmentRoutes = router;
