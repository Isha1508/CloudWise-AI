import api from "@/services/api";

export interface Resource {
  provider: string;
  instance_type: string;
  prometheus_instance: string;

  vcpu: number;
  ram_gb: number;

  cpu_percent: number;
  ram_percent: number;
  disk_percent: number;

  network_bytes_per_second: number;

  monthly_cost: number;
}

class ResourceService {
  async getResources(): Promise<Resource[]> {
    const { data } =
      await api.get<Resource[]>("/resources/");

    return data;
  }
}

const resourceService = new ResourceService();

export default resourceService;