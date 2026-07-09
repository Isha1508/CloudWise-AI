import { useEffect, useState } from "react";

import recommendationService from "../services/recommendation.service";

import {
  formatSavings,
  getPriority,
  getBadge,
} from "../utils/recommendation.utils";

export interface RecommendationCard {
  id: number;
  title: string;
  description: string;
  savings: string;
  confidence: string;
  priority: string;
  badge: string;
  glow: string;
  color: string;
  status: string;
}

export default function useRecommendations() {
  const [recommendations, setRecommendations] =
    useState<RecommendationCard[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const fetchRecommendations = async () => {
    try {
      setLoading(true);

      const data =
        await recommendationService.getRecommendations();

      const mapped: RecommendationCard[] =
        data.map((item) => {
          const priority = getPriority(
            item.confidence,
            item.risk
          );

          const ui = getBadge(priority);

          return {
            id: item.id,

            title: "Resize Instance",

            description:
              item.recommended_instance,

            savings: formatSavings(
              item.monthly_savings
            ),

            confidence: `${item.confidence}%`,

            priority,

            badge: ui.badge,

            glow: ui.glow,

            color: ui.color,

            status: item.status,
          };
        });

      setRecommendations(mapped);

      setError(null);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Failed to load recommendations."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommendations();
  }, []);

  return {
    recommendations,
    loading,
    error,
    refresh: fetchRecommendations,
  };
}