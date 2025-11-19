import express from 'express';
import validateRequest from '../../middlewares/validateRequest';

import { contactInformationController } from './contact-information.controller';
import { contactValidation } from './contact-information.validation';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';

const router = express.Router();

router.post(
  '/',
  authenticate,
  authorize('admin'),
  validateRequest(contactValidation.createContactInfoSchema),
  contactInformationController.createContactInfoController
);
router.patch(
  '/',
  authenticate,
  authorize('admin'),
  contactInformationController.updateContactInfoController
);
router.get('/', contactInformationController.getContactInfoController);

export const contactInformationRoutes = router;
