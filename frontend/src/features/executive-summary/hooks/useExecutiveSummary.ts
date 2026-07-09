import { useEffect, useState } from "react";

import summaryService from "../../dashboard/services/summary.service";
import type { ExecutiveSummaryResponse } from "../../dashboard/services/summary.service";

export function useExecutiveSummary() {
  const [summary, setSummary] =
    useState<ExecutiveSummaryResponse | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const loadSummary = async () => {
    try {
      setLoading(true);
      setError("");

      const data =
        await summaryService.getExecutiveSummary();

      setSummary(data);
    } catch {
      setError("Failed to load executive summary.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSummary();
  }, []);

  return {
    summary,
    loading,
    error,
    refresh: loadSummary,
  };
}