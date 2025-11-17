import express from 'express';
import validateRequest from '../../middlewares/validateRequest';

import { galleryCategoryController } from './galleryCategory.controller';
import { groupValidation } from './galleryCategory.validation';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';

const router = express.Router();

router.post(
  '/',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.galleryCategoryFormSchema),
  galleryCategoryController.galleryCategoryCreate
);
router.patch(
  '/:id',
  authenticate,
  authorize('admin'),
  galleryCategoryController.galleryCategoryUpdate
);
router.get('/', galleryCategoryController.galleryCategoryList);
router.delete('/:id', galleryCategoryController.galleryCategoryDelete);
router.get('/:id', galleryCategoryController.galleryCategoryGetById);

export const galleryCategoryRoutes = router;
