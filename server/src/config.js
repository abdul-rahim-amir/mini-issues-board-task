import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 4000,
  mongoUri: process.env.MONGO_URI || 'mongodb://localhost:27017/mini_issues_board',
  jwtSecret: process.env.JWT_SECRET || 'change_me',
  accessTtl: parseInt(process.env.ACCESS_TOKEN_TTL || '3600', 10),
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
};
