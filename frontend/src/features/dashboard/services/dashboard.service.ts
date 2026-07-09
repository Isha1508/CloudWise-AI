import api from "@/services/api";

export interface DashboardResponse {
  total_resources: number;
  total_recommendations: number;
  healthy_resources: number;
  critical_resources: number;
  total_monthly_cost: number;
  estimated_monthly_waste: number;
  estimated_monthly_savings: number;
  average_optimization_score: number;
}

class DashboardService {
  async getDashboard(): Promise<DashboardResponse> {
    const { data } = await api.get<DashboardResponse>("/dashboard/");

    return data;
  }
}

export default new DashboardService();