import { useEffect, useState } from "react";

import summaryService, {
  type ExecutiveSummaryResponse,
} from "../services/summary.service";

export default function useExecutiveSummary() {
  const [summary, setSummary] =
    useState<ExecutiveSummaryResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const fetchSummary = async () => {
    try {
      setLoading(true);

      const data =
        await summaryService.getExecutiveSummary();

      setSummary(data);

      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load executive summary."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  return {
    summary,
    loading,
    error,
    refresh: fetchSummary,
  };
}