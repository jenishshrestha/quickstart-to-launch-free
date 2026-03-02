/**
 * Simple environment variable management.
 * This replaces @t3-oss/env-nextjs to allow CI/PR checks to pass without secrets.
 */
export const env = {
  // Server-side
  APP_DOMAIN: process.env.APP_DOMAIN as string,
  DATABASE_URL: process.env.DATABASE_URL as string,
  BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET as string,
  BETTER_AUTH_URL: process.env.BETTER_AUTH_URL as string,
  CAPTCHA_SECRET_KEY: process.env.CAPTCHA_SECRET_KEY as string,
  GITHUB_CLIENT_ID: process.env.GITHUB_CLIENT_ID as string,
  GITHUB_CLIENT_SECRET: process.env.GITHUB_CLIENT_SECRET as string,
  NODE_ENV: (process.env.NODE_ENV as 'development' | 'test' | 'production') || 'development',

  // Client-side (vended to browser via NEXT_PUBLIC_ prefix)
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL as string,
  NEXT_PUBLIC_BETTER_AUTH_URL: process.env.NEXT_PUBLIC_BETTER_AUTH_URL as string,
  NEXT_PUBLIC_CAPTCHA_SITE_KEY: process.env.NEXT_PUBLIC_CAPTCHA_SITE_KEY as string,
};
