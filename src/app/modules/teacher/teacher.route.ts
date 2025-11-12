import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import { upload } from '../../util/multerConfig';
import { TeacherController } from './teacher.controller';

const router = express.Router();

router.post(
  '/teacher',
  authenticate,
  authorize('admin'),
  upload.single('image'),
  TeacherController.createTeacher
);
router.get('/teacher', TeacherController.teacherList);
router.get('/teacher-by-department', TeacherController.getTeachersByDepartment);
router.patch(
  '/teacher/:id',
  authenticate,
  upload.single('image'),
  TeacherController.updateTeacher
);
router.delete(
  '/teacher/:id',
  authenticate,
  authorize('admin'),
  TeacherController.deleteTeacher
);

export const TeacherRoutes = router;
