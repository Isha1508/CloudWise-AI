import { motion } from "framer-motion";
import {
  TrendingUp,
  IndianRupee,
  ArrowUpRight,
} from "lucide-react";

const forecast = [
  { month: "Jun", value: 8200 },
  { month: "Jul", value: 11200 },
  { month: "Aug", value: 15400 },
  { month: "Sep", value: 18600 },
];

export default function SavingsForecast() {
  const max = Math.max(...forecast.map((i) => i.value));

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.45,
      }}
      className="
        relative
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-gradient-to-br
        from-[#101827]
        via-[#0f172a]
        to-[#111827]
        p-6
        shadow-[0_20px_60px_rgba(0,0,0,.45)]
      "
    >
      {/* Background Glow */}

      <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-start justify-between">

          <div>

            <p
              className="
                text-xs
                uppercase
                tracking-[0.22em]
                text-cyan-400
              "
            >
              Forecast
            </p>

            <h2 className="mt-3 text-2xl font-semibold text-white">
              Savings Forecast
            </h2>

            <p className="mt-2 text-slate-400">
              Projected savings over the next four months
            </p>

          </div>

          <div className="flex flex-col items-end gap-3">

            <div className=" rounded-full bg-emerald-500/15 px-6 py-2 text-sm font-semibold text-emerald-400">+23% </div>

            <div
              className="
                flex
                h-12
                w-12
                items-center
                justify-center
                rounded-2xl
                bg-gradient-to-br
                from-cyan-500
                via-blue-500
                to-indigo-500
              "
            >
              <TrendingUp
                size={22}
                className="text-white"
              />
            </div>

          </div>

        </div>

        {/* Total */}

        <div className="mt-8">

          <p className="text-sm text-slate-400">
            Total projected savings
          </p>

          <h3 className="mt-2 text-5xl font-bold text-white">
            ₹42,660
          </h3>

        </div>

        {/* Forecast Bars */}

        <div className="flex h-48 items-end justify-between gap-4">

          {forecast.map((item, index) => {

            const height =
              (item.value / max) * 150;

            return (

              <div
                key={item.month}
                className="flex flex-1 flex-col items-center"
              >

                <motion.div
                  initial={{
                    height: 0,
                  }}
                  animate={{
                    height,
                  }}
                  transition={{
                    duration: 0.9,
                    delay: index * 0.12,
                  }}
                  whileHover={{
                    scaleY: 1.05,
                  }}
                  className="
                    relative
                    w-full
                    rounded-t-3xl
                    bg-gradient-to-t
                    from-cyan-500
                    via-blue-500
                    to-indigo-400
                    shadow-[0_10px_35px_rgba(34,211,238,.35)]
                  "
                >

                  <div
                    className="
                      absolute
                      inset-x-0
                      top-0
                      h-5
                      rounded-t-3xl
                      bg-white/20
                    "
                  />

                </motion.div>

                <span className="mt-4 text-sm text-slate-400">
                  {item.month}
                </span>

              </div>

            );

          })}

        </div>
                {/* Summary */}

        <div
          className="
            mt-8
            rounded-3xl
            border
            border-emerald-500/20
            bg-gradient-to-r
            from-emerald-500/10
            via-cyan-500/5
            to-transparent
            p-6
          "
        >
          <div className="flex items-center justify-between">

            <div>

              <p
                className="
                  text-xs
                  uppercase
                  tracking-[0.2em]
                  text-slate-400
                "
              >
                Estimated Annual Savings
              </p>

              <div className="mt-3 flex items-center gap-2">

                <IndianRupee
                  size={26}
                  className="text-emerald-400"
                />

                <span className="text-4xl font-bold text-white">
                  97,200
                </span>

              </div>

              <p className="mt-2 text-sm text-slate-500">
                Based on current AI optimization recommendations
              </p>

            </div>

            <div className="text-right">

              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  bg-emerald-500/15
                  px-4
                  py-2
                  text-emerald-400
                "
              >
                <ArrowUpRight size={18} />

                <span className="font-semibold">
                  +24%
                </span>

              </div>

              <p className="mt-3 text-sm text-slate-500">
                Growth vs previous forecast
              </p>

            </div>

          </div>

        </div>

        {/* Bottom Stats */}

        <div className="mt-6 grid grid-cols-3 gap-4">

          <div
            className="
              rounded-2xl
              border
              border-white/8
              bg-white/[0.04]
              p-4
            "
          >
            <p className="text-xs text-slate-500">
              Avg / Month
            </p>

            <p className="mt-2 text-2xl font-semibold text-white">
              ₹10.6K
            </p>

          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/8
              bg-white/[0.04]
              p-4
            "
          >
            <p className="text-xs text-slate-500">
              Confidence
            </p>

            <p className="mt-2 text-2xl font-semibold text-cyan-300">
              97%
            </p>

          </div>

                    <div
            className="
              rounded-2xl
              border
              border-white/8
              bg-white/[0.04]
              p-4
            "
          >
            <p className="text-xs text-slate-500">
              ROI
            </p>

            <p className="mt-2 text-2xl font-semibold text-emerald-400">
              3.8x
            </p>

          </div>

        </div>

      </div>

    </motion.div>
  );
}