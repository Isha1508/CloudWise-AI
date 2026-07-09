import type { ReactNode } from "react";
import {
  Activity,
  Cpu,
  Database,
  HardDrive,
  MemoryStick,
} from "lucide-react";

import type { Resource } from "../../dashboard/services/resource.service";
import { formatCurrency } from "../../dashboard/utils/formatters";
import ResourceRecommendation from "./ResourceRecommendation";

interface Props {
  resources: Resource[];
}

export default function ResourceTable({
  resources,
}: Props) {
  if (resources.length === 0) {
    return (
      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-white/10
          bg-white/5
          p-16
          text-center
          backdrop-blur-xl
          shadow-[0_12px_40px_rgba(0,0,0,0.30)]
        "
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/5" />

        <div className="relative">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl border border-cyan-400/20 bg-cyan-500/10">
            <Database
              size={34}
              className="text-cyan-300"
            />
          </div>

          <h3 className="text-2xl font-bold text-white">
            No Resources Found
          </h3>

          <p className="mx-auto mt-3 max-w-lg text-slate-400">
            CloudWise AI couldn't find any monitored infrastructure
            resources. Once monitoring begins, your cloud inventory
            will automatically appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Infrastructure Inventory
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            Cloud Resources
          </h2>
        </div>

        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-5 py-3 backdrop-blur-md">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
            Total Resources
          </p>

          <p className="mt-1 text-2xl font-bold text-white">
            {resources.length}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {resources.map((resource, index) => {
          const utilization = Math.max(
            resource.cpu_percent,
            resource.ram_percent
          );
          
          const providerTheme =
  resource.provider.toLowerCase() === "aws"
    ? {
        badge: "border-orange-400/20 bg-orange-500/10 text-orange-300",
        glow: "from-orange-500/10 via-transparent to-orange-500/5",
      }
    : resource.provider.toLowerCase() === "azure"
    ? {
        badge: "border-blue-400/20 bg-blue-500/10 text-blue-300",
        glow: "from-blue-500/10 via-transparent to-blue-500/5",
      }
    : {
        badge: "border-emerald-400/20 bg-emerald-500/10 text-emerald-300",
        glow: "from-emerald-500/10 via-transparent to-emerald-500/5",
      };

          const status =
            utilization >= 90
              ? {
                  label: "High Load",
                  className:
                    "border border-red-500/20 bg-red-500/10 text-red-300",
                }
              : utilization >= 70
              ? {
                  label: "Warning",
                  className:
                    "border border-amber-500/20 bg-amber-500/10 text-amber-300",
                }
              : {
                  label: "Healthy",
                  className:
                    "border border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
                };

          return (
            <div
              key={`${resource.provider}-${resource.instance_type}-${index}`}
              className="
                group
                relative
                overflow-hidden
                rounded-[28px]
                border
                border-white/10
                bg-white/5
                p-7
                backdrop-blur-xl
                shadow-[0_12px_40px_rgba(0,0,0,0.28)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-cyan-400/30
                hover:shadow-[0_18px_60px_rgba(34,211,238,0.15)]
              "
            >
              <div
              className={`absolute inset-0 bg-gradient-to-br ${providerTheme.glow}`}
              />

              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">

                {/* Left Section */}

                <div className="flex-1">

                  <div className="flex items-center gap-3">

                    <span
                      className={`rounded-full border px-4 py-1.5 text-xs font-semibold tracking-[0.18em] ${providerTheme.badge}`}
                    >
                      {resource.provider.toUpperCase()}
                    </span>

                    <span
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold backdrop-blur-md ${status.className}`}
                    >
                      {status.label}
                    </span>

                  </div>

                  <h3 className="mt-5 text-3xl font-bold tracking-tight text-white">
                    {resource.instance_type}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    Virtual machine actively monitored by CloudWise AI.
                    Live utilization metrics and AI-powered optimization
                    recommendations are continuously evaluated.
                  </p>

                </div>

                {/* Metrics */}

<div className="grid flex-1 grid-cols-2 gap-4 lg:grid-cols-4">
  <Metric
  icon={<Cpu size={20} />}
  label="CPU"
  value={`${resource.cpu_percent.toFixed(1)}%`}
  percentage={resource.cpu_percent}
/>

  <Metric
  icon={<MemoryStick size={20} />}
  label="RAM"
  value={`${resource.ram_percent.toFixed(1)}%`}
  percentage={resource.ram_percent}
/>

  <Metric
  icon={<HardDrive size={20} />}
  label="Disk"
  value={`${resource.disk_percent.toFixed(1)}%`}
  percentage={resource.disk_percent}
/>

  <Metric
    icon={<Activity size={20} />}
    label="Cost"
    value={`₹${formatCurrency(resource.monthly_cost)}`}
  />
</div>

</div>

<div className="relative mt-8 border-t border-white/10 pt-6">

  <div className="mb-5 flex items-center gap-3">

    <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.7)] animate-pulse" />

    <span className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
      AI Recommendation
    </span>

  </div>

  <ResourceRecommendation
    resource={resource}
  />

</div>

<div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent" />

</div>

);
})}

</div>

</>
);
}
interface MetricProps {
  icon: ReactNode;
  label: string;
  value: string;
  percentage?: number;
}

function Metric({
  icon,
  label,
  value,
  percentage,
}: MetricProps) {
  const isCost = label === "Cost";

  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-2xl
        border
        border-white/10
        bg-white/5
        p-5
        backdrop-blur-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/20
        hover:bg-white/10
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-gradient-to-br
          from-cyan-500/5
          via-transparent
          to-blue-500/5
          opacity-0
          transition-opacity
          duration-300
          group-hover:opacity-100
        "
      />

      <div className="relative">

        <div className="flex items-center gap-3">

          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-xl
              border
              border-cyan-400/20
              bg-cyan-500/10
              text-cyan-300
              transition-transform
              duration-300
              group-hover:scale-110
            "
          >
            {icon}
          </div>

          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            {label}
          </span>

        </div>

        <p
          className={`mt-5 text-3xl font-bold tracking-tight ${
            isCost
              ? "text-emerald-400"
              : "text-white"
          }`}
        >
          {value}
        </p>

        <div className="mt-3 h-1 overflow-hidden rounded-full bg-white/5">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              isCost
                ? "bg-emerald-400"
                : label === "CPU"
                ? "bg-cyan-400"
                : label === "RAM"
                ? "bg-violet-400"
                : "bg-amber-400"
            }`}
            style={{
              width: `${isCost ? 100 : Math.min(100, percentage ?? 0)}%`,
            }}
          />
        </div>

      </div>
    </div>
  );
}
             