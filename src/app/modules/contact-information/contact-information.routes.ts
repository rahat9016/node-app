import express from 'express';
import validateRequest from '../../middlewares/validateRequest';

import { contactInformationController } from './contact-information.controller';
import { contactValidation } from './contact-information.validation';

const router = express.Router();

router.post(
  '/',
  validateRequest(contactValidation.createContactInfoSchema),
  contactInformationController.createContactInfoController
);
router.patch('/', contactInformationController.updateContactInfoController);
router.get('/', contactInformationController.getContactInfoController);

export const contactInformationRoutes = router;
