import {
  Cpu,
  Database,
  HardDrive,
  MemoryStick,
  TrendingUp,
} from "lucide-react";

import { formatCurrency } from "../../dashboard/utils/formatters";

interface ResourceStatsProps {
  totalResources: number;
  totalMonthlyCost: number;
  averageCpu: number;
  averageRam: number;
}

export default function ResourceStats({
  totalResources,
  totalMonthlyCost,
  averageCpu,
  averageRam,
}: ResourceStatsProps) {
  const stats = [
    {
      title: "Resources",
      value: totalResources,
      subtitle: "Infrastructure monitored",
      icon: Database,
      glow: "from-cyan-500/20 to-sky-500/10",
    },
    {
      title: "Monthly Cost",
      value: `₹${formatCurrency(totalMonthlyCost)}`,
      subtitle: "Current cloud spend",
      icon: HardDrive,
      glow: "from-violet-500/20 to-indigo-500/10",
    },
    {
      title: "Average CPU",
      value: `${averageCpu.toFixed(1)}%`,
      subtitle: "Across all resources",
      icon: Cpu,
      glow: "from-emerald-500/20 to-green-500/10",
    },
    {
      title: "Average RAM",
      value: `${averageRam.toFixed(1)}%`,
      subtitle: "Memory utilization",
      icon: MemoryStick,
      glow: "from-amber-500/20 to-orange-500/10",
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
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-6
              backdrop-blur-xl
              shadow-[0_12px_40px_rgba(0,0,0,0.28)]
              transition-all
              duration-300
              hover:-translate-y-1.5
              hover:border-cyan-400/25
              hover:shadow-[0_18px_50px_rgba(34,211,238,0.18)]
            "
          >
            <div
              className={`absolute inset-0 bg-gradient-to-br ${stat.glow} opacity-70`}
            />

            <div className="relative flex h-full flex-col">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">
                    {stat.title}
                  </p>

                  <h2 className="mt-4 text-4xl font-bold tracking-tight text-white">
                    {stat.value}
                  </h2>

                  <p className="mt-2 text-sm text-slate-400">
                    {stat.subtitle}
                  </p>
                </div>

                <div
                  className="
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    backdrop-blur-md
                    transition-transform
                    duration-300
                    group-hover:scale-110
                  "
                >
                  <Icon
                    size={24}
                    className="text-cyan-300"
                  />
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-emerald-400">
                <TrendingUp size={16} />
                <span>Live infrastructure metrics</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}