import { useQuery } from "@tanstack/react-query";
import { api } from "@shared/routes";

export function useCars() {
  return useQuery({
    queryKey: [api.cars.list.path],
    queryFn: async () => {
      const res = await fetch(api.cars.list.path);
      if (!res.ok) throw new Error("Failed to fetch fleet");
      return api.cars.list.responses[200].parse(await res.json());
    },
  });
}

export function useCar(id: number) {
  return useQuery({
    queryKey: [api.cars.get.path, id],
    queryFn: async () => {
      const res = await fetch(api.cars.get.path.replace(":id", String(id)));
      if (res.status === 404) return null;
      if (!res.ok) throw new Error("Failed to fetch car details");
      return api.cars.get.responses[200].parse(await res.json());
    },
    enabled: !isNaN(id),
  });
}
