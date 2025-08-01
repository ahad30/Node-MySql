// dotenv.js
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD || undefined,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
};

export const dotenvHelper = {
  dbConfig,
  port: process.env.PORT,
};