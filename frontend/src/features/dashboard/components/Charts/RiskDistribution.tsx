import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";
import { ShieldCheck } from "lucide-react";
import { useDashboardData } from "../../context/DashboardContext";


export default function RiskDistribution() {
  const { resources } = useDashboardData();

  const data = useMemo(() => {
    const total = resources.length;

    if (total === 0) {
      return [
        { name: "Low Risk", value: 0, color: "#22C55E" },
        { name: "Medium Risk", value: 0, color: "#F59E0B" },
        { name: "High Risk", value: 0, color: "#EF4444" },
      ];
    }

    let low = 0;
    let medium = 0;
    let high = 0;

    resources.forEach((resource) => {
      const cpu = resource.cpu_percent;
      const ram = resource.ram_percent;

      if (cpu < 15 && ram < 15) {
        high++;
      } else if (cpu < 40 || ram < 40) {
        medium++;
      } else {
        low++;
      }
    });

    return [
      {
        name: "Low Risk",
        value: Math.round((low / total) * 100),
        color: "#22C55E",
      },
      {
        name: "Medium Risk",
        value: Math.round((medium / total) * 100),
        color: "#F59E0B",
      },
      {
        name: "High Risk",
        value: Math.round((high / total) * 100),
        color: "#EF4444",
      },
    ];
  }, [resources]);

  const totalResources = resources.length;

  const overallHealth =
    data.find((item) => item.name === "Low Risk")?.value ?? 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 20,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: .5,
      }}
      className="
        relative
        overflow-hidden
        rounded-[32px]
        h-full
        border
        border-white/10
        bg-gradient-to-br
        from-[#101827]
        via-[#0f172a]
        to-[#111827]
        p-7
        shadow-[0_20px_60px_rgba(0,0,0,.45)]
      "
    >
      {/* Glow */}

      <div
        className="
          absolute
          -right-20
          -top-20
          h-60
          w-60
          rounded-full
          bg-emerald-500/10
          blur-[120px]
        "
      />

      <div className="relative z-10">

        <div className="flex items-start justify-between">

          <div>

            <div className="flex items-center gap-2">

              <ShieldCheck
                className="text-emerald-400"
                size={18}
              />

              <span
                className="
                  text-xs
                  uppercase
                  tracking-[0.22em]
                  text-emerald-400
                "
              >
                Risk Analysis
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
              Risk Distribution
            </h2>

            <p className="mt-2 text-slate-400">
              AI analyzed resource health
            </p>

          </div>

          <button
            className="
              rounded-xl
              border
              border-white/10
              bg-white/5
              px-4
              py-2
              text-sm
              text-slate-300
              hover:bg-white/10
            "
          >
            View All
          </button>

        </div>

        <div className="mt-8 h-[290px]">

          <ResponsiveContainer>

            <PieChart>

              <defs>

                <filter id="ringGlow">

                  <feGaussianBlur
                    stdDeviation="5"
                    result="blur"
                  />

                  <feMerge>

                    <feMergeNode in="blur" />

                    <feMergeNode in="SourceGraphic" />

                  </feMerge>

                </filter>

              </defs>

              <Pie
                data={data}
                dataKey="value"
                innerRadius={78}
                outerRadius={106}
                strokeWidth={0}
                paddingAngle={4}
                filter="url(#ringGlow)"
              >
                {data.map((entry) => (

                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />

                ))}
              </Pie>
                          </PieChart>

          </ResponsiveContainer>

          {/* Center Content */}

          <div
            className="
              pointer-events-none
              absolute
              left-1/2
              top-[54%]
              flex
              -translate-x-1/2
              -translate-y-1/2
              flex-col
              items-center
            "
          >
            <div className="mt-2 text-4xl font-bold tracking-tight text-white">
              {totalResources}
            </div>

            <div className="mt-2 text-sm text-slate-400">
              Total Resources
            </div>
          </div>

        </div>

        {/* Legend */}

        <div className="mt-25 space-y-4">

          {data.map((item) => (

            <motion.div
              key={item.name}
              whileHover={{
                x: 4,
              }}
              transition={{
                duration: .2,
              }}
              className="
                flex
                items-center
                justify-between
                rounded-2xl
                border
                border-white/8
                bg-white/[0.03]
                px-4
                py-3
              "
            >

              <div className="flex items-center gap-3">

                <div
                  className="h-3.5 w-3.5 rounded-full"
                  style={{
                    background: item.color,
                  }}
                />

                <span className="font-medium text-white">
                  {item.name}
                </span>

              </div>

              <div className="flex items-center gap-3">

                <span className="text-slate-400">
                  {item.value}%
                </span>

                <div
                  className="h-2 w-20 overflow-hidden rounded-full bg-white/5"
                >
                  <motion.div
                    initial={{
                      width: 0,
                    }}
                    animate={{
                      width: `${item.value}%`,
                    }}
                    transition={{
                      duration: 1,
                      delay: .2,
                    }}
                    className="h-full rounded-full"
                    style={{
                      background: item.color,
                    }}
                  />

                </div>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Footer */}

        <div
          className="
            mt-6
            rounded-2xl
            border
            border-emerald-500/20
            bg-emerald-500/10
            px-5
            py-4
          "
        >

          <div className="flex items-center justify-between">

            <div>

              <p className="text-xs uppercase tracking-[0.18em] text-emerald-300">
                Overall Health
              </p>

              <h3 className="mt-2 text-2xl font-semibold text-white">
                {overallHealth >= 80
                ? "Healthy"
                : overallHealth >= 50
                ? "Moderate"
                : "Needs Attention"}
              </h3>

            </div>

            <div
              className="
                rounded-full
                bg-emerald-500/20
                px-4
                py-2
                text-lg
                font-semibold
                text-emerald-300
              "
            >
              {overallHealth}%
            </div>

          </div>

        </div>

      </div>

    </motion.div>
  );
}