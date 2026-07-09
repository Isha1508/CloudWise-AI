import { useQuery } from "@tanstack/react-query";

import monitoringService from "../services/monitoring.service";

export function useMonitoringProviders() {
  return useQuery({
    queryKey: ["monitoring-providers"],

    queryFn: () =>
      monitoringService.getProviders(),

    staleTime: Infinity,
  });
}

export function useMonitoringResources(
  provider: string,
) {
  return useQuery({
    queryKey: [
      "monitoring-resources",
      provider,
    ],

    queryFn: () =>
      monitoringService.getResources(
        provider,
      ),

    enabled: !!provider,
  });
}

export function useMonitoringMetrics(
  provider: string,
) {
  return useQuery({
    queryKey: [
      "monitoring-metrics",
      provider,
    ],

    queryFn: () =>
      monitoringService.getMetrics(
        provider,
      ),

    enabled: !!provider,
  });
}