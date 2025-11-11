import express from 'express';
import { AdmissionRoutes } from '../modules/admissions/admission.routes';
import { AuthRoutes } from '../modules/auth/auth.routes';
import { departmentRoutes } from '../modules/department/department.routes';
import { FacultyRoutes } from '../modules/facultyTeacher/facultyTeacher.route';
import { LatestNewsRoutes } from '../modules/latestNews/latestNews.routes';
import { MediaLibraryRoutes } from '../modules/mediaLibrary/mediaLibrary.routes';

const router = express.Router();

const moduleRoutes = [
  {
    path:'/auth',
    route: AuthRoutes
  },
  {
    path:'/',
    route: LatestNewsRoutes, 
  },
  {
    path:'/student',
    route: AdmissionRoutes
  },
  {
    path: '/media-library',
    route: MediaLibraryRoutes,
  },
  {
    path: '/',
    route: departmentRoutes,
  },
  {
    path: '/faculty',
    route: FacultyRoutes,
  },
];

moduleRoutes.forEach(route => router.use(route.path, route.route));
export default router;
