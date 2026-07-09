import api from "@/services/api";

export interface Recommendation {
  id: number;

  resource_id: number;

  optimization_type: string;

  recommendation_title: string;

  priority: string;

  recommended_instance: string;

  recommended_monthly_cost: number;

  monthly_savings: number;

  yearly_savings: number;

  confidence: number;

  risk: string;

  status: string;

  metadata?: {description?: string; } & Record<string, unknown>;

  created_at: string;

  updated_at: string;
}

class RecommendationService {
  async getRecommendations(): Promise<Recommendation[]> {
    const { data } = await api.get<Recommendation[]>(
      "/recommendation"
    );

    return data;
  }

  async getRecommendationsForResource(
    resourceId: number,
  ): Promise<Recommendation[]> {
    const { data } = await api.get<Recommendation[]>(
      `/recommendation/${resourceId}`,
    );

    return data;
  }
}

export default new RecommendationService();