export function formatSavings(value: number): string {
  return `₹${value.toLocaleString("en-IN")}/mo`;
}

export function getPriority(
  confidence: number,
  risk: string
): "High" | "Medium" | "Safe" {
  if (risk.toLowerCase() === "low" && confidence >= 95) {
    return "Safe";
  }

  if (confidence >= 85) {
    return "High";
  }

  return "Medium";
}

export function getBadge(priority: string) {
  switch (priority) {
    case "Safe":
      return {
        badge:
          "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
        glow: "bg-emerald-500/10",
        color: "text-emerald-400",
      };

    case "High":
      return {
        badge:
          "bg-amber-500/15 text-amber-300 border-amber-500/20",
        glow: "bg-amber-500/10",
        color: "text-amber-400",
      };

    default:
      return {
        badge:
          "bg-cyan-500/15 text-cyan-300 border-cyan-500/20",
        glow: "bg-cyan-500/10",
        color: "text-cyan-400",
      };
  }
}