import { Router } from 'express';
import validateRequest from '../../middlewares/validateRequest';
import { NewsTagController } from './newsTag.controller';
import { NewsTagSchemaValidation } from './newsTag.validation';

const router = Router();

router.post(
  '/',
  // authenticate,
  // authorize('admin'),
  validateRequest(NewsTagSchemaValidation.createNewsTagSchema),
  NewsTagController.createNewsTag
);

router.get(
  '/',
  // authenticate,
  // authorize('admin'),
  NewsTagController.getNewsTags
);
router.get(
  '/:id',
  // authenticate,
  // authorize('admin'),
  NewsTagController.getNewsTag
);

router.patch(
  '/:id',
  // authenticate,
  // authorize('admin'),
  validateRequest(NewsTagSchemaValidation.updateNewsTagSchema),
  NewsTagController.updateNewsTag
);

router.delete(
  '/:id',
  // authenticate,
  // authorize('admin'),
  NewsTagController.deleteNewsTag
);

export const NewsAndTagRoutes = router;
