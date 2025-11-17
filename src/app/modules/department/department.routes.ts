import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import validateRequest from '../../middlewares/validateRequest';

import { departmentController } from './department.controller';
import { groupValidation } from './department.validation';

const router = express.Router();

router.post(
  '/',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.departmentFormSchema),
  departmentController.departmentCreate
);
router.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.departmentFormSchema),
  departmentController.departmentUpdate
);
router.get('/', departmentController.departmentList);
router.delete('/:id', departmentController.departmentDelete);
router.get('/:id', departmentController.departmentGetById);

export const departmentRoutes = router;
