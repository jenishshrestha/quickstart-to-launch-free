import { useQuery } from "@tanstack/react-query";
import { getUsersAction } from "../api/actions";

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const result = await getUsersAction();
      if (result?.data) {
        return result.data;
      }
      return [];
    },
  });
}
