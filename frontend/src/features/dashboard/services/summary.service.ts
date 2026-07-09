import api from "@/services/api";

export interface ExecutiveSummaryResponse {
  total_resources: number;

  total_monthly_savings: number;

  total_yearly_savings: number;

  average_optimization_score: number;

  executive_message: string;

  recommendations: {
    explainability: {
      executive_summary: string;
      resource_analysis: string;
      recommendation_reason: string;
      trend_analysis: string;
      business_impact: string;
      optimization_summary: string;
    };

    forecast: {
      monthly_savings: number;
      quarterly_savings: number;
      half_year_savings: number;
      yearly_savings: number;
      three_year_projection: number;
      annual_growth_rate: number;
      roi_level: string;
    };
  }[];
}

class SummaryService {
  async getExecutiveSummary(): Promise<ExecutiveSummaryResponse> {
    const { data } =
      await api.get<ExecutiveSummaryResponse>(
        "/executive-summary"
      );

    return data;
  }
}

const summaryService = new SummaryService();

export default summaryService;