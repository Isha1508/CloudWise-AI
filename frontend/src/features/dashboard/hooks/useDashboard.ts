import { useEffect, useState } from "react";

import dashboardService, {
  type DashboardResponse,
} from "../services/dashboard.service";

export default function useDashboard() {
  const [dashboard, setDashboard] =
    useState<DashboardResponse | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const response =
        await dashboardService.getDashboard();

      setDashboard(response);

      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return {
    dashboard,
    loading,
    error,
    refresh: fetchDashboard,
  };
}