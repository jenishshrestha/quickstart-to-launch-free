"use server";

import { authActionClient } from "@/shared/lib/safe-action";
import { DashboardDAL } from "./dashboard-dal";

/**
 * Get Dashboard Metrics Action
 */
export const getDashboardMetricsAction = authActionClient.action(async () => {
  const result = await DashboardDAL.getMetrics();

  if (!result.success) {
    throw new Error(result.message);
  }

  return result.data;
});

/**
 * Get Recent Users Action
 */
export const getRecentUsersAction = authActionClient.action(async () => {
  const result = await DashboardDAL.getRecentUsers();

  if (!result.success) {
    throw new Error(result.message);
  }

  return result.data;
});
