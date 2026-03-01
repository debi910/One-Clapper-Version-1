import dotenv from 'dotenv';
import { db } from './src/database/connection.js';
import { users } from './src/database/schema.js';
import { eq } from 'drizzle-orm';

dotenv.config();

(async () => {
  try {
    const [user] = await db.select().from(users).where(eq(users.email, 'adir@gmail.com')).limit(1);
    console.log('user', user);
  } catch (err) {
    console.error('caught error', err);
  }
})();
