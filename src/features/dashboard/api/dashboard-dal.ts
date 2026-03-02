import fs from 'node:fs';
import path from 'node:path';
import { count, desc, gte } from 'drizzle-orm';
import { dbAction } from '@/dal';
import { db } from '@/shared/lib/db';
import { session, user } from '@/shared/lib/db-schema';

export const DashboardDAL = {
  /**
   * Fetch high-level dashboard metrics
   */
  getMetrics: () =>
    dbAction(
      async () => {
        // 1. Total Users
        const [totalUsersRes] = await db.select({ value: count() }).from(user);
        
        // 2. Active Sessions (not expired)
        const [activeSessionsRes] = await db
          .select({ value: count() })
          .from(session)
          .where(gte(session.expiresAt, new Date()));

        // 3. New Users (Last 30 days)
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
        const [newUsersRes] = await db
          .select({ value: count() })
          .from(user)
          .where(gte(user.createdAt, thirtyDaysAgo));

        return {
          totalUsers: totalUsersRes?.value || 0,
          activeSessions: activeSessionsRes?.value || 0,
          newUsers: newUsersRes?.value || 0,
        };
      },
      { errorMessage: 'Failed to fetch dashboard metrics' },
    ),

  /**
   * Fetch recently signed-up users
   */
  getRecentUsers: (limit = 5) =>
    dbAction(
      async () => {
        return await db
          .select({
            id: user.id,
            name: user.name,
            email: user.email,
            image: user.image,
            createdAt: user.createdAt,
          })
          .from(user)
          .orderBy(desc(user.createdAt))
          .limit(limit);
      },
      { errorMessage: 'Failed to fetch recent users' },
    ),
};
