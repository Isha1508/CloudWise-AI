import { useEffect, useState } from "react";
import type { UtilizationMetrics } from "./types";

const HISTORY_LENGTH = 20;

const random = (
  value: number,
  variation: number
) =>
  Math.max(
    0,
    Math.min(
      1,
      value +
        (Math.random() - 0.5) *
          variation
    )
  );

const INITIAL_METRICS: UtilizationMetrics = {
  cpu: 0.64,
  memory: 0.42,
  disk: 0.36,
  network: 0.28,
  aiConfidence: 0.96,
};

export function useTerrainData() {
  const [metrics, setMetrics] =
    useState<UtilizationMetrics>(INITIAL_METRICS);

  const [history, setHistory] = useState<
    UtilizationMetrics[]
  >(() =>
    Array.from({ length: HISTORY_LENGTH }, () => INITIAL_METRICS)
  );

  useEffect(() => {
    const interval =
      setInterval(() => {
        setMetrics((prev) => {
          const next: UtilizationMetrics = {
            cpu: random(prev.cpu, 0.08),
            memory: random(
              prev.memory,
              0.06
            ),
            disk: random(
              prev.disk,
              0.03
            ),
            network: random(
              prev.network,
              0.12
            ),
            aiConfidence: random(
              prev.aiConfidence,
              0.015
            ),
          };

          setHistory((prevHistory) => [
            ...prevHistory.slice(-(HISTORY_LENGTH - 1)),
            next,
          ]);

          return next;
        });
      }, 2000);

    return () =>
      clearInterval(interval);
  }, []);

  return { metrics, history };
}
