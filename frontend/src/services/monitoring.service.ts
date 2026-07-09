import api from "./api";

export interface MonitoringProvider {
  id: string;
  name: string;
}

class MonitoringService {
  async getProviders() {
    const { data } = await api.get("/monitoring/providers");
    return data.providers as MonitoringProvider[];
  }

  async getResources(provider: string) {
    const { data } = await api.get("/monitoring/resources", {
      params: { provider },
    });

    return data;
  }

  async getMetrics(provider: string) {
    const { data } = await api.get("/monitoring/metrics", {
      params: { provider },
    });

    return data;
  }

  async refresh(provider: string) {
    const { data } = await api.get("/monitoring/refresh", {
      params: { provider },
    });

    return data;
  }
}

export default new MonitoringService();