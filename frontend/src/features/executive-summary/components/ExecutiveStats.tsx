import {
  IndianRupee,
  Server,
  TrendingUp,
  Target,
} from "lucide-react";

import { formatCurrency } from "../../dashboard/utils/formatters";

interface Props {
  totalResources: number;
  monthlySavings: number;
  yearlySavings: number;
  optimizationScore: number;
}

export default function ExecutiveStats({
  totalResources,
  monthlySavings,
  yearlySavings,
  optimizationScore,
}: Props) {
  const cards = [
    {
      title: "Resources",
      value: totalResources,
      icon: Server,
    },
    {
      title: "Monthly Savings",
      value: `₹${formatCurrency(monthlySavings)}`,
      icon: IndianRupee,
    },
    {
      title: "Yearly Savings",
      value: `₹${formatCurrency(yearlySavings)}`,
      icon: TrendingUp,
    },
    {
      title: "Optimization",
      value: `${optimizationScore.toFixed(0)}%`,
      icon: Target,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-6
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-cyan-400/20
              hover:shadow-[0_15px_40px_rgba(34,211,238,.12)]
            "
          >
            <div className="flex items-center justify-between">

              <p className="text-sm text-slate-400">
                {card.title}
              </p>

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-500/10">

              <Icon
                  size={22}
                  className="text-cyan-300"
              />

              </div>

            </div>

            <h2 className="mt-5 text-3xl font-bold text-white">
              {card.value}
            </h2>

          </div>
        );
      })}
    </div>
  );
}