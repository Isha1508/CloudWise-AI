export function formatCurrency(value: number): string {
  if (!Number.isFinite(value)) return "₹0";

  const abs = Math.abs(value);

  if (abs >= 10000000) {
    return `${(value / 10000000).toFixed(1)}Cr`;
  }

  if (abs >= 100000) {
    return `${(value / 100000).toFixed(1)}L`;
  }

  if (abs >= 1000) {
    return `${(value / 1000).toFixed(1)}K`;
  }

  return `${value.toFixed(0)}`;
}

export function formatPercentage(value: number): string {
  return `${Math.round(value)}%`;
}

export function formatCompactNumber(value: number): string {
  return new Intl.NumberFormat("en-IN", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}