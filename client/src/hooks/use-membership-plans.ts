import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useMembershipPlans() {
  return useQuery({
    queryKey: [api.membershipPlans.list.path],
    queryFn: async () => {
      const res = await fetch(api.membershipPlans.list.path);
      if (!res.ok) throw new Error("Failed to fetch membership plans");
      return api.membershipPlans.list.responses[200].parse(await res.json());
    },
  });
}
