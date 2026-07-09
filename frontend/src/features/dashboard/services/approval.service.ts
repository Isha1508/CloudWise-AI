import api from "@/services/api";

import type { Recommendation } from "./recommendation.service";

class ApprovalService {
  async approve(
    recommendationId: number
  ): Promise<Recommendation> {
    const { data } = await api.post<Recommendation>(
      `/approval/${recommendationId}/approve`
    );

    return data;
  }

  async reject(
    recommendationId: number
  ): Promise<Recommendation> {
    const { data } = await api.post<Recommendation>(
      `/approval/${recommendationId}/reject`
    );

    return data;
  }

  async execute(
    recommendationId: number
  ): Promise<Recommendation> {
    const { data } = await api.post<Recommendation>(
      `/approval/${recommendationId}/execute`
    );

    return data;
  }

  async getAuditHistory() {
    const { data } = await api.get(
      "/approval/audit-history"
    );

    return data;
  }
}

const approvalService = new ApprovalService();

export default approvalService;