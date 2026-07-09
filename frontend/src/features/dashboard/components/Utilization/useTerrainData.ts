import { useEffect, useState } from "react";

import resourceService, {
  type Resource,
} from "../../services/resource.service";

import type { UtilizationMetrics } from "./types";

const HISTORY_LENGTH = 20;

export function useTerrainData() {
  const [metrics, setMetrics] =
    useState<UtilizationMetrics>({
      cpu: 0,
      memory: 0,
      disk: 0,
      network: 0,
      aiConfidence: 0,
    });

  const [history, setHistory] =
    useState<UtilizationMetrics[]>([]);

  const loadMetrics = async () => {
    try {
      const resources =
        await resourceService.getResources();

      if (!resources.length) {
        return;
      }

      const cpu =
        resources.reduce(
          (sum: number, item: Resource) => sum + item.cpu_percent,
          0
        ) /
        resources.length;

      const memory =
        resources.reduce(
          (sum: number, item: Resource) => sum + item.ram_percent,
          0
        ) /
        resources.length;

      const disk =
        resources.reduce(
          (sum: number, item: Resource) => sum + item.disk_percent,
          0
        ) /
        resources.length;

      const network =
        resources.reduce(
          (sum: number, item: Resource) => sum + item.network_bytes_per_second,
          0
        ) /
        resources.length;

      const metrics: UtilizationMetrics = {
        cpu: cpu / 100,
        memory: memory / 100,
        disk: disk / 100,

        network: Math.min(
          network / 1000,
          1
        ),

        aiConfidence:
          cpu < 30 && memory < 40
            ? 0.96
            : cpu < 60
            ? 0.88
            : 0.72,
      };

      setMetrics(metrics);

      setHistory((previous) => {
        const updated = [
          ...previous,
          metrics,
        ];

        return updated.slice(
          -HISTORY_LENGTH
        );
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadMetrics();

    const interval =
      setInterval(loadMetrics, 5000);

    return () =>
      clearInterval(interval);
  }, []);

  return {
    metrics,
    history,
  };
}