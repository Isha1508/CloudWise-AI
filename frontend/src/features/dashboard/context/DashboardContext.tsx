import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import dashboardService, {
  type DashboardResponse,
} from "../services/dashboard.service";

import recommendationService, {
  type Recommendation,
} from "../services/recommendation.service";

import summaryService, {
  type ExecutiveSummaryResponse,
} from "../services/summary.service";

import resourceService, {
  type Resource,
} from "../services/resource.service";

interface DashboardContextType {
  dashboard: DashboardResponse | null;

  resources: Resource[];

  recommendations: Recommendation[];

  summary: ExecutiveSummaryResponse | null;

  loading: boolean;

  error: string | null;

  refresh: () => Promise<void>;
}

const DashboardContext =
  createContext<DashboardContextType | null>(
    null
  );

interface Props {
  children: ReactNode;
}

export function DashboardProvider({
  children,
}: Props) {
  const [dashboard, setDashboard] =
    useState<DashboardResponse | null>(null);

  const [resources, setResources] =
    useState<Resource[]>([]);

  const [recommendations, setRecommendations] =
    useState<Recommendation[]>([]);

  const [summary, setSummary] =
    useState<ExecutiveSummaryResponse | null>(
      null
    );

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const refresh = async () => {
    try {
      setLoading(true);

      const [
        dashboardData,
        resourceData,
        recommendationData,
        summaryData,
      ] = await Promise.all([
        dashboardService.getDashboard(),

        resourceService.getResources(),

        recommendationService.getRecommendations(),

        summaryService.getExecutiveSummary(),
    ]);

      setDashboard(dashboardData);

      setResources(resourceData);

      setRecommendations(
        recommendationData
      );

      setSummary(summaryData);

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
    refresh();
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        dashboard,
        resources,
        recommendations,
        summary,
        loading,
        error,
        refresh,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboardData() {
  const context =
    useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboardData must be used inside DashboardProvider."
    );
  }

  return context;
}