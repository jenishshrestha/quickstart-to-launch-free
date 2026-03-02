'use server';

import { authActionClient } from '@/shared/lib/safe-action';
import { UserDAL } from './user-dal';
import { auth } from '@/shared/lib/auth';
import { createUserSchema } from '../types/user-schemas';

/**
 * Get All Users Action
 */
export const getUsersAction = authActionClient.action(async () => {
  const result = await UserDAL.getAll();

  if (!result.success) {
    throw new Error(result.message);
  }

  return result.data;
});

/**
 * Create User Action
 */
export const createUserAction = authActionClient
  .schema(createUserSchema)
  .action(async ({ parsedInput }) => {
    const { email, password, name } = parsedInput;

    try {
      const result = await auth.api.createUser({
        headers: new Headers(), // Better Auth internal requirement for some drivers
        body: {
          email,
          password,
          name,
        },
      });

      return result;
    } catch (error: any) {
      console.error('Failed to create user:', error);
      throw new Error(error.message || 'Failed to create user');
    }
  });
