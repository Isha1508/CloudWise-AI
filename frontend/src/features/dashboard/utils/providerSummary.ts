export interface Resource {
  provider: string;
  instance_type: string;
  vcpu: number;
  ram_gb: number;
  cpu_percent: number;
  ram_percent: number;
  disk_percent: number;
  network_bytes_per_second: number;
  monthly_cost: number;
}

export interface ProviderSummary {
  id: number;
  provider: string;
  short: string;
  resources: number;
  spend: string;
  health: number;
  uptime: string;
  color: string;
  glow: string;
}

const PROVIDER_CONFIG = {
  aws: {
    provider: "Amazon Web Services",
    short: "AWS",
    color: "#F59E0B",
    glow: "bg-amber-500/10",
  },
  azure: {
    provider: "Microsoft Azure",
    short: "Azure",
    color: "#3B82F6",
    glow: "bg-blue-500/10",
  },
  gcp: {
    provider: "Google Cloud",
    short: "GCP",
    color: "#22C55E",
    glow: "bg-emerald-500/10",
  },
} as const;

export function buildProviderSummary(
  resources: Resource[]
): ProviderSummary[] {
  const grouped = new Map<string, Resource[]>();

  resources.forEach((resource) => {
    const key = resource.provider.toLowerCase();

    if (!grouped.has(key)) {
      grouped.set(key, []);
    }

    grouped.get(key)!.push(resource);
  });

  return Array.from(grouped.entries()).map(([providerKey, items], index) => {
    const config =
      PROVIDER_CONFIG[providerKey as keyof typeof PROVIDER_CONFIG] ?? {
        provider: providerKey.toUpperCase(),
        short: providerKey.toUpperCase(),
        color: "#06B6D4",
        glow: "bg-cyan-500/10",
      };

    const totalCost = items.reduce(
      (sum, item) => sum + item.monthly_cost,
      0
    );

    const averageCpu =
  items.reduce((sum, item) => sum + item.cpu_percent, 0) /
  items.length;

const averageMemory =
  items.reduce((sum, item) => sum + item.ram_percent, 0) /
  items.length;

/*
 * Higher utilization isn't always healthier.
 * Target utilization is around 60–70%.
 */
const utilization = (averageCpu + averageMemory) / 2;

  let health = 100;

  if (utilization < 5) {
    health = 86;
  } else if (utilization < 20) {
    health = 90;
  } else if (utilization < 40) {
    health = 95;
  } else if (utilization <= 70) {
    health = 100;
  } else {
    health = Math.max(60, 100 - Math.round(utilization - 70));
  }

    return {
      id: index + 1,
      provider: config.provider,
      short: config.short,
      resources: items.length,
      spend: new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      notation: totalCost >= 1000 ? "compact" : "standard",
      maximumFractionDigits: 1,
    }).format(totalCost),
      health,
      uptime: averageCpu < 90 ? "99.99%" : "99.90%",
      color: config.color,
      glow: config.glow,
    };
  });
}