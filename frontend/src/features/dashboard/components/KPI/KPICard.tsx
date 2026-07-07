import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface KPICardProps {
  title: string;
  value: string;
  change: string;
  icon: LucideIcon;
  iconColor: string;
  chartColor: string;
}

const sparklines: Record<string, number[]> = {
  "Monthly Cost": [52, 58, 63, 70, 78, 84, 90, 98, 104, 112, 120, 125],

  "Projected Savings": [18, 20, 22, 26, 31, 38, 46, 57, 69, 81, 90, 97],

  "AI Confidence": [91, 92, 92, 93, 94, 94, 95, 95, 96, 96, 97, 97],

  Resources: [58, 62, 59, 67, 65, 71, 69, 74, 72, 77, 74, 81],
};

export default function KPICard({
  title,
  value,
  change,
  icon: Icon,
  iconColor,
  chartColor,
}: KPICardProps) {
  const width = 170;
  const height = 60;
  const sparkline =
  sparklines[title] ?? sparklines.Resources;

  const max = Math.max(...sparkline);
  const min = Math.min(...sparkline);

  const points = sparkline
    .map((v, i) => {
      const x = (i / (sparkline.length - 1)) * width;
      const y = height - 8 - ((v - min) / (max - min || 1)) * (height - 16);
      return `${x},${y}`;
    })
    .join(" ");

  const positive = !change.startsWith("-");

  return (
    <motion.div
      whileHover={{
        y: -4,
        scale: 1.015,
      }}
      transition={{
        duration: 0.22,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/8
        bg-gradient-to-br
        from-white/[0.06]
        via-white/[0.03]
        to-white/[0.02]
        backdrop-blur-3xl
        p-5
        shadow-[0_15px_45px_rgba(0,0,0,.35)]
      "
    >
      {/* Glow */}

      <div
        className="absolute -right-14 -top-14 h-36 w-36 rounded-full opacity-20 blur-[90px]"
        style={{
          background: iconColor,
        }}
      />

      <div className="relative z-10">
        {/* Header */}

        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
              {title}
            </p>

            <h2 className="mt-2 text-[30px] font-semibold tracking-tight text-white">
              {value}
            </h2>
          </div>

          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              border
              border-white/10
              backdrop-blur-xl
            "
            style={{
              background: `${iconColor}20`,
            }}
          >
            <Icon
              size={20}
              color={iconColor}
            />
          </div>
        </div>

        {/* Sparkline */}

        <div className="mt-10">
          <svg
            width="100%"
            height="42"
            viewBox={`0 0 ${width} ${height}`}
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id={`gradient-${title}`}
                x1="0%"
                x2="100%"
              >
                <stop
                  offset="0%"
                  stopColor={chartColor}
                  stopOpacity="0.25"
                />

                <stop
                  offset="100%"
                  stopColor={chartColor}
                />
              </linearGradient>
            </defs>
            
            <polygon
              fill={chartColor}
              opacity="0.22"
              points={`0,${height} ${points} ${width},${height}`}
            />

            <polyline
              fill="none"
              stroke={chartColor}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />
          </svg>
        </div>

        {/* Footer */}

        <div className="mt-5 flex items-center justify-between">
          <div
            className={`flex items-center gap-1.5 text-sm font-medium ${
              positive
                ? "text-emerald-400"
                : "text-red-400"
            }`}
          >
            {positive ? (
              <ArrowUpRight size={15} />
            ) : (
              <ArrowDownRight size={15} />
            )}

            {change}
          </div>

          <span className="text-[11px] text-slate-500">
            vs last month
          </span>
        </div>
      </div>

      {/* Hover Border */}

      <motion.div
        className="absolute inset-0 rounded-3xl border border-cyan-400/0"
        whileHover={{
          borderColor: "rgba(34,211,238,.25)",
        }}
      />
    </motion.div>
  );
}