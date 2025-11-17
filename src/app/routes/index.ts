import express from 'express';
import { AdmissionRoutes } from '../modules/admissions/admission.routes';
import { AuthRoutes } from '../modules/auth/auth.routes';
import { departmentRoutes } from '../modules/department/department.routes';
import { MediaLibraryRoutes } from '../modules/mediaLibrary/mediaLibrary.routes';
import { mediaSectionRoutes } from '../modules/mediaSection/mediaSection.routes';
import { NewAndNoticeRoutes } from '../modules/news-and-notice/newsNotice.route';
import { NewsAndTagRoutes } from '../modules/newsTag/newsTag.route';
import { noticeRoutes } from '../modules/notice/notice.routes';
import { TeacherRoutes } from '../modules/teacher/teacher.route';
import { OfficeStaffRoutes } from '../modules/office-staffs/officeStaffs.route';
import { galleryCategoryRoutes } from '../modules/gallery-category/galleryCategory.routes';

const router = express.Router();

const moduleRoutes = [
  {
    path:'/auth',
    route: AuthRoutes
  },
  {
    path:'/notice',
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
    path: '/department',
    route: departmentRoutes,
  },
  {
    path: '/',
    route: TeacherRoutes,
  },
  {
    path: '/media-section',
    route: mediaSectionRoutes,
  },
  {
    path: '/news-and-tag',
    route: NewsAndTagRoutes,
  },
  {
    path: '/news-and-notice',
    route: NewAndNoticeRoutes,
  },
  {
    path: '/office-staff',
    route: OfficeStaffRoutes,
  },
  {
    path: '/gallery-category',
    route: galleryCategoryRoutes,
  },
];

moduleRoutes.forEach(route => router.use(route.path, route.route));
export default router;
