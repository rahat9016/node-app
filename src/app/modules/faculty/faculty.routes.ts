import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import validateRequest from '../../middlewares/validateRequest';
import { FacultyController } from './faculty.controller';
import { groupValidation } from './faculty.validation';

const router = express.Router();

router.post(
  '/faculty',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.facultyFormSchema),
  FacultyController.facultyCreate
);
router.patch(
  '/faculty/:id',
  authenticate,
  authorize('admin'),
  validateRequest(groupValidation.facultyFormSchema),
  FacultyController.categoryUpdate
);
router.get('/faculty', FacultyController.facultyList);
router.delete('/faculty/:id', FacultyController.facultyDelete);
router.get('/faculty/:id', FacultyController.facultyGetById);
export const facultyRoutes = router;
