import { useEffect, useMemo, useState } from "react";

import approvalService from "../../dashboard/services/approval.service";
import recommendationService from "../../dashboard/services/recommendation.service";

import type { Recommendation } from "../../dashboard/services/recommendation.service";

export function useApprovals() {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const loadRecommendations = async () => {
    try {
      setLoading(true);
      setError("");

      const data =
        await recommendationService.getRecommendations();

      setRecommendations(data);
    } catch {
      setError("Failed to load approvals.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecommendations();
  }, []);

  const refresh = loadRecommendations;

  const approve = async (id: number) => {
  try {
    await approvalService.approve(id);
    await refresh();
  } catch {
    setError("Failed to approve recommendation.");
  }
};

const reject = async (id: number) => {
  try {
    await approvalService.reject(id);
    await refresh();
  } catch {
    setError("Failed to reject recommendation.");
  }
};

const execute = async (id: number) => {
  try {
    await approvalService.execute(id);
    await refresh();
  } catch {
    setError("Failed to execute recommendation.");
  }
};

  const approved = useMemo(
    () =>
      recommendations.filter(
        (item) => item.status === "Accepted"
      ).length,
    [recommendations]
  );

  const rejected = useMemo(
    () =>
      recommendations.filter(
        (item) => item.status === "Rejected"
      ).length,
    [recommendations]
  );

  const pending = useMemo(
    () =>
      recommendations.filter(
        (item) => item.status === "Pending"
      ).length,
    [recommendations]
  );

  return {
    recommendations,

    loading,

    error,

    refresh,

    approve,

    reject,

    execute,

    approved,

    rejected,

    pending,
  };
}