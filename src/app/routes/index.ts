import express from 'express';
import { admissionNoticeRoutes } from '../modules/admission-notice/admission-notice.route';
import { admissionRoutes } from '../modules/admission/admission.routes';
import { AuthRoutes } from '../modules/auth/auth.routes';
import { contactInformationRoutes } from '../modules/contact-information/contact-information.routes';
import { departmentRoutes } from '../modules/department/department.routes';
import { galleryCategoryRoutes } from '../modules/gallery-category/galleryCategory.routes';
import { GalleryRoutes } from '../modules/gallery/gallery.route';
import { mediaSectionRoutes } from '../modules/mediaSection/mediaSection.routes';
import { NewAndNoticeRoutes } from '../modules/news-and-notice/newsNotice.route';
import { NewsAndTagRoutes } from '../modules/newsTag/newsTag.route';
import { noticeRoutes } from '../modules/notice/notice.routes';
import { OfficeStaffRoutes } from '../modules/office-staffs/officeStaffs.route';
import { SchoolNoticeRoutes } from '../modules/school-notice/school-notice.route';
import { TeacherRoutes } from '../modules/teacher/teacher.route';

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
    path:'/',
    route: SchoolNoticeRoutes, 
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
  {
    path: '/',
    route: GalleryRoutes,
  },
  {
    path: '/admission',
    route: admissionRoutes,
  },
  {
    path: '/contact-information',
    route: contactInformationRoutes,
  },
  {
    path: '/admission',
    route: admissionNoticeRoutes,
  },
  
  
];

moduleRoutes.forEach(route => router.use(route.path, route.route));
export default router;
