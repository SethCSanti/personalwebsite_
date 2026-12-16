import { betterAuth } from 'better-auth';
import { admin } from 'better-auth/plugins';
import { Pool } from 'pg';

export function getAuth() {
  const databaseUrl = process.env.DATABASE_URL;
  const secret = process.env.BETTER_AUTH_SECRET;
  if (!databaseUrl || !secret) throw new Error('DATABASE_URL and BETTER_AUTH_SECRET must be configured');

  return betterAuth({
    database: new Pool({ connectionString: databaseUrl }),
    baseURL: process.env.BETTER_AUTH_URL,
    secret,
    emailAndPassword: { enabled: true, disableSignUp: true },
    trustedOrigins: process.env.BETTER_AUTH_TRUSTED_ORIGINS?.split(',').map((origin) => origin.trim()),
    plugins: [admin()],
  });
}
