import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres';

export const db = drizzle({
  connection: {
    url: process.env.DATABASE_URL!,
    ssl: 'require',
  },
});