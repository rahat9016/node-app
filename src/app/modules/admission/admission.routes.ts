import express from 'express';
import validateRequest from '../../middlewares/validateRequest';

import { admissionController } from './admission.controller';
import { groupValidation } from './admission.validation';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';

const router = express.Router();

router.post(
  '/requirement',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.admissionRequirementFormSchema),
  admissionController.admissionRequirementCreate
);
router.get('/requirement', admissionController.admissionRequirementList);
router.get('/requirement/:id', admissionController.getAdmissionRequirementById);
router.patch(
  '/requirement/:id',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.admissionRequirementUpdateSchema),
  admissionController.admissionRequirementUpdate
);
router.delete(
  '/requirement/:id',
  authenticate,
  authorize('admin'),
  admissionController.admissionRequirementDelete
);

export const admissionRoutes = router;
