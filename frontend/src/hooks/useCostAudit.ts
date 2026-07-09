import { useQuery } from "@tanstack/react-query";

import costAuditService from "../services/costAudit.service";

import type {
  AuditPreset,
} from "../services/costAudit.service";

interface UseCostAuditOptions {
  preset?: AuditPreset;
  startDate?: string;
  endDate?: string;
}

export function useCostAudit({
  preset = "30d",
  startDate,
  endDate,
}: UseCostAuditOptions = {}) {
  return useQuery({
    queryKey: [
      "cost-audit",
      preset,
      startDate,
      endDate,
    ],

    queryFn: () =>
      costAuditService.getAudit({
        preset,
        startDate,
        endDate,
      }),

    staleTime: 5 * 60 * 1000,

    gcTime: 10 * 60 * 1000,

    retry: 2,

    refetchOnWindowFocus: false,
  });
}