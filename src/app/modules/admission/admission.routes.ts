import express from 'express';
import validateRequest from '../../middlewares/validateRequest';

import { admissionController } from './admission.controller';
import { groupValidation } from './admission.validation';

const router = express.Router();

router.post(
  '/requirement',
  validateRequest(groupValidation.admissionRequirementFormSchema),
  admissionController.admissionRequirementCreate
);
router.get('/requirement', admissionController.admissionRequirementList);
router.get('/requirement/:id', admissionController.getAdmissionRequirementById);
router.patch(
  '/requirement/:id',
  validateRequest(groupValidation.admissionRequirementUpdateSchema),
  admissionController.admissionRequirementUpdate
);
router.delete(
  '/requirement/:id',
  admissionController.admissionRequirementDelete
);

export const admissionRoutes = router;
