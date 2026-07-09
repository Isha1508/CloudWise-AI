import {
  Sparkles,
  IndianRupee,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

import { formatCurrency } from "../../dashboard/utils/formatters";

interface Props {
  totalRecommendations: number;
  totalMonthlySavings: number;
  averageConfidence: number;
  acceptedRecommendations: number;
}

export default function RecommendationStats({
  totalRecommendations,
  totalMonthlySavings,
  averageConfidence,
  acceptedRecommendations,
}: Props) {
  const stats = [
    {
      title: "Recommendations",
      value: totalRecommendations,
      icon: Sparkles,
    },
    {
      title: "Monthly Savings",
      value: `₹${formatCurrency(totalMonthlySavings)}`,
      icon: IndianRupee,
    },
    {
      title: "Confidence",
      value: `${averageConfidence.toFixed(0)}%`,
      icon: ShieldCheck,
    },
    {
      title: "Accepted",
      value: acceptedRecommendations,
      icon: TrendingUp,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="
              rounded-3xl
              border
              border-white/10
              bg-[#111827]
              p-6
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-400">
                {stat.title}
              </p>

              <Icon
                size={20}
                className="text-cyan-400"
              />
            </div>

            <h2 className="mt-5 text-3xl font-bold text-white">
              {stat.value}
            </h2>
          </div>
        );
      })}
    </div>
  );
}