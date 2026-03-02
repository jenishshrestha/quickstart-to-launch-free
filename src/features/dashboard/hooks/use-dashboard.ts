import { useQuery } from "@tanstack/react-query";
import {
  getDashboardMetricsAction,
  getRecentUsersAction,
} from "../api/actions";

export function useDashboardMetrics() {
  return useQuery({
    queryKey: ["dashboard-metrics"],
    queryFn: async () => {
      const response = await getDashboardMetricsAction();
      if (response?.data) return response.data;
      throw new Error(response?.serverError || "Failed to fetch metrics");
    },
  });
}

export function useRecentUsers() {
  return useQuery({
    queryKey: ["recent-users"],
    queryFn: async () => {
      const response = await getRecentUsersAction();
      if (response?.data) return response.data;
      throw new Error(response?.serverError || "Failed to fetch recent users");
    },
  });
}
