import express from 'express';
import authenticate from '../../middlewares/authMiddleware';
import { authorize } from '../../middlewares/authorizeMiddleware';
import validateRequest from '../../middlewares/validateRequest';
import { AuthController } from './auth.controller';
import { authValidation } from './auth.validation';
const router = express.Router();

router.post(
  '/signup',
  validateRequest(authValidation.createUserZodSchema),
  AuthController.signupUser
);
router.post(
  '/signing',
  validateRequest(authValidation.signingUserZodSchema),
  AuthController.signingUser
);
router.post(
  '/refresh-token',
  validateRequest(authValidation.tokenZodSchema),
  AuthController.refreshToken
);
router.get('/user-list', authenticate, authorize("admin"),  AuthController.userList);
router.get('/user/:id', authenticate, AuthController.getUserById);
// router.post('/upload-information', AuthController.sentEmail);

export const AuthRoutes = router;
