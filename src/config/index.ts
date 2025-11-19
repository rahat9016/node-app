import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });
export default {
  server_url: process.env.SERVER_URL,
  env: process.env.NODE_ENV,
  port: process.env.PORT || 8000,
  database_url: process.env.DATABASE_URL,
  default_user_pass: process.env.DEFAULT_USER_PASS,
  jwt: {
    secret: process.env.JWT_SECRET || 'bangladesh-international-school-and-collage',
    refreshSecret:
      process.env.JWT_REFRESH_SECRET || 'bangladesh-international-school-and-collage',
    expires: process.env.JWT_EXPIRES_IN,
    refreshExpires: process.env.JWT_REFRESH_EXPIRES_IN,
  },
  smtp: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }  
};
