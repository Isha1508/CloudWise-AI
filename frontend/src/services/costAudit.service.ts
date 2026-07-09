import api from "./api";

export type AuditPreset =
  | "7d"
  | "30d"
  | "60d"
  | "90d"
  | "custom";

export interface CostAuditParams {
  preset?: AuditPreset;
  startDate?: string;
  endDate?: string;
}

class CostAuditService {
  async getAudit({
    preset = "30d",
    startDate,
    endDate,
  }: CostAuditParams = {}) {
    const params = new URLSearchParams();

    params.append("preset", preset);

    if (preset === "custom") {
      if (startDate) {
        params.append("start_date", startDate);
      }

      if (endDate) {
        params.append("end_date", endDate);
      }
    }

    const { data } = await api.get(
      `/cost-audit?${params.toString()}`
    );

    return data;
  }
}

export default new CostAuditService();