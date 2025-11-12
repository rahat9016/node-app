import express from 'express';
import { AdmissionRoutes } from '../modules/admissions/admission.routes';
import { AuthRoutes } from '../modules/auth/auth.routes';
import { departmentRoutes } from '../modules/department/department.routes';
import { leafletRoutes } from '../modules/leaflet/leaflet.routes';
import { MediaLibraryRoutes } from '../modules/mediaLibrary/mediaLibrary.routes';
import { noticeRoutes } from '../modules/notice/notice.routes';
import { TeacherRoutes } from '../modules/teacher/teacher.route';

const router = express.Router();

const moduleRoutes = [
  {
    path:'/auth',
    route: AuthRoutes
  },
  {
    path:'/',
    route: noticeRoutes, 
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
    path: '/',
    route: TeacherRoutes,
  },
  {
    path: '/leaflet',
    route: leafletRoutes,
  },
];

moduleRoutes.forEach(route => router.use(route.path, route.route));
export default router;
