import { motion } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingDown, TrendingUp } from "lucide-react";
import { useDashboardData } from "../../context/DashboardContext";

function generateTrend(
  currentSpend: number,
  optimizedSpend: number
) {
  return [
    {
      month: "Mar",
      actual: currentSpend * 0.78,
      optimized: optimizedSpend * 0.78,
    },
    {
      month: "Apr",
      actual: currentSpend * 0.83,
      optimized: optimizedSpend * 0.82,
    },
    {
      month: "May",
      actual: currentSpend * 0.89,
      optimized: optimizedSpend * 0.87,
    },
    {
      month: "Jun",
      actual: currentSpend * 0.94,
      optimized: optimizedSpend * 0.91,
    },
    {
      month: "Jul",
      actual: currentSpend * 0.98,
      optimized: optimizedSpend * 0.95,
    },
    {
      month: "Aug",
      actual: currentSpend,
      optimized: optimizedSpend,
    },
  ];
}

const filters = ["1M", "3M", "6M", "1Y"];

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  return (
    <div
      className="
        rounded-2xl
        border
        border-white/10
        bg-[#0f172a]/95
        px-5
        py-4
        shadow-2xl
        backdrop-blur-3xl
      "
    >
      <p className="mb-3 text-sm font-semibold text-white">
        {label}
      </p>

      <div className="space-y-2">

        <div className="flex items-center justify-between gap-8">
          <span className="text-cyan-400">
            Current Cost
          </span>

          <span className="font-semibold text-white">
            ₹{payload[0].value}K
          </span>
        </div>

        <div className="flex items-center justify-between gap-8">
          <span className="text-violet-400">
            Optimized
          </span>

          <span className="font-semibold text-white">
            ₹{payload[1].value}K
          </span>
        </div>

      </div>
    </div>
  );
}

export default function CostTrendChart() {
  const {
  resources,
  recommendations,
} = useDashboardData();

const totalMonthlyCost = resources.reduce(
  (sum, resource) => sum + resource.monthly_cost,
  0
);

const totalMonthlySavings =
  recommendations.reduce(
    (sum, recommendation) =>
      sum + recommendation.monthly_savings,
    0
  );

const optimizedSpend = Math.max(
  totalMonthlyCost - totalMonthlySavings,
  0
);

const data = generateTrend(
  totalMonthlyCost,
  optimizedSpend
);
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
        relative
        overflow-hidden
        rounded-[34px]
        border
        border-white/10
        bg-gradient-to-br
        from-[#101827]
        via-[#0f172a]
        to-[#111827]
        p-7
        shadow-[0_25px_80px_rgba(0,0,0,.45)]
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -right-24
          -top-24
          h-72
          w-72
          rounded-full
          bg-cyan-500/10
          blur-[120px]
        "
      />

      <div
        className="
          absolute
          left-0
          bottom-0
          h-56
          w-56
          rounded-full
          bg-violet-500/10
          blur-[120px]
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-start justify-between">

          <div>

            <div className="flex items-center gap-3">

              <div
                className="
                  h-3
                  w-3
                  rounded-full
                  bg-cyan-400
                "
              />

              <span
                className="
                  text-xs
                  uppercase
                  tracking-[0.25em]
                  text-cyan-400
                "
              >
                Analytics
              </span>

            </div>

            <h2
              className="
                mt-4
                text-2xl
                font-semibold
                text-white
              "
            >
              Cloud Cost Trend
            </h2>

            <p className="mt-2 text-slate-400">
              Compare current infrastructure cost
              against AI optimized recommendations.
            </p>

          </div>

          {/* Filters */}

          <div className="flex gap-2">

            {filters.map((item, index) => (

              <button
                key={item}
                className={`
                  rounded-xl
                  px-4
                  py-2
                  text-sm
                  transition-all

                  ${
                    index === 2
                      ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg"
                      : "border border-white/10 bg-white/5 text-slate-400 hover:bg-white/10"
                  }
                `}
              >
                {item}
              </button>

            ))}

          </div>

        </div>

        {/* Stats Row */}

        <div className="mt-8 grid grid-cols-2 gap-5">
                  <div
            className="
              rounded-2xl
              border
              border-white/8
              bg-white/[0.03]
              p-5
              backdrop-blur-xl
            "
          >
            <div className="flex items-center justify-between">

              <span className="text-sm text-slate-400">
                Current Spend
              </span>

              <TrendingUp
                className="text-cyan-400"
                size={18}
              />

            </div>

            <div className="mt-3 text-3xl font-semibold text-white">
              ₹{(totalMonthlyCost / 1000).toFixed(1)}K
            </div>

            <div className="mt-2 flex items-center gap-2">

              <span className="rounded-full bg-cyan-500/15 px-2 py-1 text-xs text-cyan-300">
                +8.4%
              </span>

              <span className="text-xs text-slate-500">
                vs previous month
              </span>

            </div>

          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/8
              bg-white/[0.03]
              p-5
              backdrop-blur-xl
            "
          >
            <div className="flex items-center justify-between">

              <span className="text-sm text-slate-400">
                AI Optimized
              </span>

              <TrendingDown
                className="text-violet-400"
                size={18}
              />

            </div>

            <div className="mt-3 text-3xl font-semibold text-white">
              ₹{(optimizedSpend / 1000).toFixed(1)}K
            </div>

            <div className="mt-2 flex items-center gap-2">

              <span className="rounded-full bg-emerald-500/15 px-2 py-1 text-xs text-emerald-400">
                Save 29%
              </span>

              <span className="text-xs text-slate-500">
                monthly estimate
              </span>

            </div>

          </div>

        </div>

        {/* Legend */}

        <div className="mt-8 flex items-center gap-8">

          <div className="flex items-center gap-3">

            <div className="h-3 w-3 rounded-full bg-cyan-400" />

            <span className="text-sm text-slate-400">
              Current Cost
            </span>

          </div>

          <div className="flex items-center gap-3">

            <div className="h-3 w-3 rounded-full bg-violet-400" />

            <span className="text-sm text-slate-400">
              AI Optimized
            </span>

          </div>

        </div>

        {/* Chart */}

        <div className="mt-8 h-[340px]">

          <ResponsiveContainer width="100%" height="100%">

            <AreaChart
              data={data}
              margin={{
                left: 0,
                right: 0,
                top: 10,
                bottom: 0,
              }}
            >

              <defs>

                <linearGradient
                  id="actualGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#22D3EE"
                    stopOpacity={0.55}
                  />

                  <stop
                    offset="100%"
                    stopColor="#22D3EE"
                    stopOpacity={0}
                  />

                </linearGradient>

                <linearGradient
                  id="optimizedGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor="#8B5CF6"
                    stopOpacity={0.45}
                  />

                  <stop
                    offset="100%"
                    stopColor="#8B5CF6"
                    stopOpacity={0}
                  />

                </linearGradient>

              </defs>

              <CartesianGrid
                stroke="rgba(255,255,255,.05)"
                vertical={false}
                strokeDasharray="4 4"
              />

              <XAxis
                dataKey="month"
                tick={{
                  fill: "#94A3B8",
                  fontSize: 12,
                }}
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                tick={{
                  fill: "#94A3B8",
                  fontSize: 12,
                }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                content={<CustomTooltip />}
                cursor={{
                  stroke: "#22D3EE",
                  strokeDasharray: "3 3",
                }}
              />
                            <Area
                type="monotone"
                dataKey="actual"
                stroke="#22D3EE"
                strokeWidth={3}
                fill="url(#actualGradient)"
                fillOpacity={1}
                animationDuration={1400}
                activeDot={{
                  r: 6,
                  stroke: "#22D3EE",
                  strokeWidth: 2,
                  fill: "#0f172a",
                }}
              />

              <Area
                type="monotone"
                dataKey="optimized"
                stroke="#8B5CF6"
                strokeWidth={3}
                fill="url(#optimizedGradient)"
                fillOpacity={1}
                animationDuration={1800}
                activeDot={{
                  r: 6,
                  stroke: "#8B5CF6",
                  strokeWidth: 2,
                  fill: "#0f172a",
                }}
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

        {/* Bottom Summary */}

        <div
          className="
            mt-8
            flex
            items-center
            justify-between
            rounded-2xl
            border
            border-white/8
            bg-white/[0.03]
            px-6
            py-5
            backdrop-blur-xl
          "
        >
          <div>

            <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
              Estimated Monthly Savings
            </p>

            <div className="mt-2 flex items-center gap-3">

              <span className="text-3xl font-semibold text-white">
                ₹{(totalMonthlySavings / 1000).toFixed(1)}K
              </span>

              <span
                className="
                  rounded-full
                  bg-emerald-500/15
                  px-3
                  py-1
                  text-sm
                  font-medium
                  text-emerald-400
                "
              >
                +29%
              </span>

            </div>

          </div>

          <motion.button
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: 0.98,
            }}
            className="
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-indigo-500
              px-6
              py-3
              font-medium
              text-white
              shadow-[0_10px_30px_rgba(34,211,238,.35)]
            "
          >
            View Full Report
          </motion.button>

        </div>

      </div>

    </motion.div>
  );
}