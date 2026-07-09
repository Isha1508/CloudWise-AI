import {
  DollarSign,
  PiggyBank,
  BrainCircuit,
  Server,
} from "lucide-react";

import KPICard from "./KPICard";
import {
  useDashboardData,
} from "../../context/DashboardContext";

const formatCurrency = (value: number) => {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)}L`;
  }

  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(1)}K`;
  }

  return `₹${value.toFixed(0)}`;
};

export default function KPISection() {
  const {
  dashboard,
  loading,
} = useDashboardData();

  const cards = [
    {
      title: "Monthly Cost",
      value: loading
        ? "--"
        : formatCurrency(
            dashboard?.total_monthly_cost ?? 0
          ),
      change: "+8.2%",
      icon: DollarSign,
      iconColor: "#22D3EE",
      chartColor: "#22D3EE",
    },
    {
      title: "Projected Savings",
      value: loading
        ? "--"
        : formatCurrency(
            dashboard?.estimated_monthly_savings ?? 0
          ),
      change: "+18.4%",
      icon: PiggyBank,
      iconColor: "#10B981",
      chartColor: "#10B981",
    },
    {
      title: "AI Confidence",
      value: loading
        ? "--"
        : `${dashboard?.average_optimization_score ?? 0}%`,
      change: "+2.1%",
      icon: BrainCircuit,
      iconColor: "#8B5CF6",
      chartColor: "#8B5CF6",
    },
    {
      title: "Resources",
      value: loading
        ? "--"
        : String(
            dashboard?.total_resources ?? 0
          ),
      change: `+${
        dashboard?.healthy_resources ?? 0
      }`,
      icon: Server,
      iconColor: "#F59E0B",
      chartColor: "#F59E0B",
    },
  ];

  return (
    <section
      className="
        grid
        gap-6
        md:grid-cols-2
        xl:grid-cols-4
      "
    >
      {cards.map((card) => (
        <KPICard
          key={card.title}
          {...card}
        />
      ))}
    </section>
  );
}