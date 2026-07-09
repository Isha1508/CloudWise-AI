import { useEffect, useMemo, useState } from "react";

import recommendationService from "../../dashboard/services/recommendation.service";
import type { Recommendation } from "../../dashboard/services/recommendation.service";

export function useRecommendations() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const loadRecommendations = async () => {
    try {
      setLoading(true);
      setError("");

      const data =
        await recommendationService.getRecommendations();

      setRecommendations(data);
    } catch {
      setError("Failed to load recommendations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecommendations();
  }, []);

  const filteredRecommendations = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return recommendations;

    return recommendations.filter(
      (recommendation) =>
        recommendation.recommended_instance
          .toLowerCase()
          .includes(query) ||
        recommendation.risk
          .toLowerCase()
          .includes(query) ||
        recommendation.status
          .toLowerCase()
          .includes(query)
    );
  }, [recommendations, search]);

  const totalMonthlySavings = useMemo(
    () =>
      recommendations.reduce(
        (sum, recommendation) =>
          sum + recommendation.monthly_savings,
        0
      ),
    [recommendations]
  );

  const averageConfidence = useMemo(() => {
    if (recommendations.length === 0) return 0;

    return (
      recommendations.reduce(
        (sum, recommendation) =>
          sum + recommendation.confidence,
        0
      ) / recommendations.length
    );
  }, [recommendations]);

  const acceptedRecommendations = useMemo(
    () =>
      recommendations.filter(
        (recommendation) =>
          recommendation.status === "Accepted"
      ).length,
    [recommendations]
  );

  return {
    recommendations: filteredRecommendations,

    loading,
    error,

    refresh: loadRecommendations,

    search,
    setSearch,

    totalRecommendations: recommendations.length,

    totalMonthlySavings,

    averageConfidence,

    acceptedRecommendations,
  };
}