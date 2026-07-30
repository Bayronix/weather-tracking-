import { useQuery } from "@tanstack/react-query";
import { apiGet } from "./client";

export interface HealthResponse {
  status: "ok" | "error";
  db: "connected" | "disconnected";
}

export function useHealthCheck() {
  return useQuery({
    queryKey: ["health"],
    queryFn: () => apiGet<HealthResponse>("/health"),
  });
}
