import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import validateRequest from '../../middlewares/validateRequest';
import { LatestNewsController } from './latestNews.controller';
import { latestNewsValidation } from './latestNews.validation';
const router = express.Router();

router.post(
  '/latest-news',
  authenticate,
  authorize('admin'),
  validateRequest(latestNewsValidation.createLatestNewsZodSchema),
  LatestNewsController.createLatestNews
);
router.get('/latest-news/:id', LatestNewsController.getLatestNewsById);
router.get(
  '/latest-news-list',
  authenticate,
  authorize('admin'),
  LatestNewsController.latestNewsList
);
router.patch(
  '/latest-news/:id',
  authenticate,
  authorize('admin'),
  LatestNewsController.updateLatestNews
);
router.delete(
  '/latest-news/:id',
  authenticate,
  authorize('admin'),
  LatestNewsController.deleteLatestNews
);
export const LatestNewsRoutes = router;
