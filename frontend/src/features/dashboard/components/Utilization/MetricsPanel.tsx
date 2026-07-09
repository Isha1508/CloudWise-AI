import { motion } from "framer-motion";
import {
  Cpu,
  HardDrive,
  Network,
  Activity,
  MemoryStick,
  DollarSign,
} from "lucide-react";

import type {
  MetricsPanelProps,
  UtilizationMetrics,
} from "./types";

/* ---------------------------------------------------------------- */
/* Sparkline                                                          */
/* ---------------------------------------------------------------- */

interface SparklineProps {
  values: number[];
  color: string;
}

function Sparkline({ values, color }: SparklineProps) {
  const width = 100;
  const height = 32;

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * width;
    const y =
      height - ((v - min) / range) * (height - 4) - 2;
    return `${x},${y}`;
  });

  const linePath = `M ${points.join(" L ")}`;
  const areaPath = `${linePath} L ${width},${height} L 0,${height} Z`;

  const gradientId = `spark-${color.replace("#", "")}`;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className="h-8 w-full"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor={color} stopOpacity={0.35} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>

      <path
        d={areaPath}
        fill={`url(#${gradientId})`}
        stroke="none"
      />

      <motion.path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 0.8 }}
      />
    </svg>
  );
}

/* ---------------------------------------------------------------- */
/* Metric row                                                         */
/* ---------------------------------------------------------------- */

interface MetricRowProps {
  title: string;
  displayValue: string;
  color: string;
  icon: React.ElementType;
  values: number[];
}

function MetricRow({
  title,
  displayValue,
  color,
  icon: Icon,
  values,
}: MetricRowProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex h-7 w-7 items-center justify-center rounded-lg"
            style={{ background: `${color}20` }}
          >
            <Icon size={14} color={color} />
          </div>

          <div className="text-[10px] font-medium uppercase tracking-[0.16em] text-slate-400">
            {title}
          </div>
        </div>

        <div
          className="text-sm font-bold"
          style={{ color }}
        >
          {displayValue}
        </div>
      </div>

      <div className="mt-2">
        <Sparkline values={values} color={color} />
      </div>
    </motion.div>
  );
}

/* ---------------------------------------------------------------- */
/* Panel                                                              */
/* ---------------------------------------------------------------- */

const pick = (
  history: UtilizationMetrics[],
  key: keyof UtilizationMetrics
) => history.map((h) => h[key]);

export default function MetricsPanel({
  metrics,
  history,
}: MetricsPanelProps) {
  const h = history && history.length > 1
    ? history
    : Array.from({ length: 8 }, () => metrics);

  const savingsSeries = h.map((m: UtilizationMetrics) =>
    Math.round(1200 + (1 - m.cpu) * 3200)
  );

  return (
    <div className="flex h-full flex-col rounded-[28px] border border-white/10 bg-[#081320] p-6 backdrop-blur-xl">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-s uppercase tracking-[0.25em] text-cyan-400">
            Live Metrics
          </div>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
          <Activity size={20} className="text-cyan-400" />
        </div>
      </div>

      <div className="mt-3 space-y-8">
        <MetricRow
          title="CPU Usage"
          displayValue={`${Math.round(metrics.cpu * 100)}%`}
          color="#22D3EE"
          icon={Cpu}
          values={pick(h, "cpu")}
        />

        <MetricRow
          title="Memory Usage"
          displayValue={`${Math.round(metrics.memory * 100)}%`}
          color="#A855F7"
          icon={MemoryStick}
          values={pick(h, "memory")}
        />

        <MetricRow
          title="Disk Usage"
          displayValue={`${Math.round(metrics.disk * 100)}%`}
          color="#10B981"
          icon={HardDrive}
          values={pick(h, "disk")}
        />

        <MetricRow
          title="Network I/O"
          displayValue={`${Math.round(metrics.network * 100)}%`}
          color="#3B82F6"
          icon={Network}
          values={pick(h, "network")}
        />

        <MetricRow
          title="Est. Savings"
          displayValue={`$${savingsSeries[savingsSeries.length - 1].toLocaleString()}/hr`}
          color="#FBBF24"
          icon={DollarSign}
          values={savingsSeries}
        />
      </div>
    </div>
  );
}
