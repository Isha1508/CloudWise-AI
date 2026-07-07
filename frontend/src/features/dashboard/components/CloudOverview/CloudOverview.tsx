import { motion } from "framer-motion";
import {
  Cloud,
  Server,
  Activity,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";

const providers = [
  {
    id: 1,
    provider: "Amazon Web Services",
    short: "AWS",
    resources: 84,
    spend: "₹52.4K",
    health: 96,
    uptime: "99.98%",
    color: "#F59E0B",
    glow: "bg-amber-500/10",
  },
  {
    id: 2,
    provider: "Microsoft Azure",
    short: "Azure",
    resources: 61,
    spend: "₹37.8K",
    health: 98,
    uptime: "99.99%",
    color: "#3B82F6",
    glow: "bg-blue-500/10",
  },
  {
    id: 3,
    provider: "Google Cloud",
    short: "GCP",
    resources: 39,
    spend: "₹18.7K",
    health: 94,
    uptime: "99.95%",
    color: "#22C55E",
    glow: "bg-emerald-500/10",
  },
];

export default function CloudOverview() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: .45,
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
        shadow-[0_25px_70px_rgba(0,0,0,.45)]
      "
    >
      {/* Glow */}

      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute left-0 bottom-0 h-56 w-56 rounded-full bg-indigo-500/10 blur-[120px]" />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-center justify-between">

          <div>

            <div className="flex items-center gap-2">

              <Cloud
                size={18}
                className="text-cyan-400"
              />

              <span
                className="
                  text-xs
                  uppercase
                  tracking-[0.22em]
                  text-cyan-400
                "
              >
                Infrastructure
              </span>

            </div>

            <h2 className="mt-4 text-2xl font-semibold text-white">
              Multi Cloud Overview
            </h2>

            <p className="mt-2 text-slate-400">
              Resource distribution across cloud providers
            </p>

          </div>

          <motion.button
            whileHover={{
              scale: 1.04,
            }}
            whileTap={{
              scale: .98,
            }}
            className="
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-white/10
              bg-white/5
              px-4
              py-2
              text-sm
              text-cyan-300
            "
          >
            View Details

            <ArrowRight size={16} />

          </motion.button>

        </div>

        {/* Provider Cards */}

        <div className="mt-8 space-y-4">
                      {providers.map((provider, index) => (
            <motion.div
              key={provider.id}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.08,
              }}
              whileHover={{
                y: -3,
                scale: 1.01,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.04]
                p-5
                backdrop-blur-xl
              "
            >
              {/* Provider Glow */}

              <div
                className={`
                  absolute
                  -right-12
                  -top-12
                  h-36
                  w-36
                  rounded-full
                  blur-[80px]
                  opacity-40
                  ${provider.glow}
                `}
              />

              <div className="relative z-10">

                {/* Top */}

                <div className="flex items-start justify-between">

                  <div className="flex gap-4">

                    <div
                      className={`
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        border
                        border-white/10
                        ${provider.glow}
                      `}
                    >
                      <Cloud
                        size={26}
                        style={{
                          color: provider.color,
                        }}
                      />
                    </div>

                    <div>

                      <h3 className="text-lg font-semibold text-white">
                        {provider.short}
                      </h3>

                      <p className="mt-1 text-sm text-slate-400">
                        {provider.provider}
                      </p>

                    </div>

                  </div>

                  <div
                    className="
                      rounded-full
                      bg-emerald-500/15
                      px-3
                      py-1
                      text-xs
                      font-semibold
                      text-emerald-400
                    "
                  >
                    Healthy
                  </div>

                </div>

                {/* Metrics */}

                <div className="mt-6 grid grid-cols-3 gap-4">

                  <div>

                    <div className="flex items-center gap-2">

                      <Server
                        size={15}
                        className="text-cyan-400"
                      />

                      <span className="text-xs text-slate-500">
                        Resources
                      </span>

                    </div>

                    <div className="mt-2 text-xl font-semibold text-white">
                      {provider.resources}
                    </div>

                  </div>

                  <div>

                    <div className="flex items-center gap-2">

                      <Activity
                        size={15}
                        className="text-violet-400"
                      />

                      <span className="text-xs text-slate-500">
                        Monthly Cost
                      </span>

                    </div>

                    <div className="mt-2 text-xl font-semibold text-white">
                      {provider.spend}
                    </div>

                  </div>

                  <div>

                    <div className="flex items-center gap-2">

                      <ShieldCheck
                        size={15}
                        className="text-emerald-400"
                      />

                      <span className="text-xs text-slate-500">
                        Uptime
                      </span>

                    </div>

                    <div className="mt-2 text-xl font-semibold text-white">
                      {provider.uptime}
                    </div>

                  </div>

                </div>

                {/* Health */}

                <div className="mt-6">

                  <div className="mb-2 flex items-center justify-between">

                    <span className="text-sm text-slate-400">
                      Health Score
                    </span>

                    <span
                      className="font-semibold"
                      style={{
                        color: provider.color,
                      }}
                    >
                      {provider.health}%
                    </span>

                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/5">

                    <motion.div
                      initial={{
                        width: 0,
                      }}
                      animate={{
                        width: `${provider.health}%`,
                      }}
                      transition={{
                        duration: 1,
                        delay: 0.2 + index * 0.1,
                      }}
                      className="h-full rounded-full"
                      style={{
                        background: provider.color,
                      }}
                    />

                  </div>

                        {/* Footer */}

                <div
                  className="
                    mt-6
                    flex
                    items-center
                    justify-between
                    border-t
                    border-white/8
                    pt-5
                  "
                >
                  <div>

                    <p className="text-xs text-slate-500">
                      AI Recommendation
                    </p>

                    <p className="mt-1 font-medium text-white">
                      Infrastructure Healthy
                    </p>

                  </div>

                  <motion.button
                    whileHover={{
                      x: 4,
                    }}
                    className="
                      flex
                      items-center
                      gap-2
                      rounded-xl
                      bg-cyan-500/10
                      px-4
                      py-2
                      text-sm
                      text-cyan-300
                      transition
                      hover:bg-cyan-500/20
                    "
                  >
                    Inspect

                    <ArrowRight size={16} />

                  </motion.button>

                </div>

              </div> 
            </div>

            </motion.div>

          ))}

        </div>

        {/* Overall Summary */}

        <div
          className="
            mt-7
            rounded-3xl
            border
            border-cyan-500/20
            bg-gradient-to-r
            from-cyan-500/10
            via-indigo-500/5
            to-transparent
            p-6
          "
        >
          <div className="grid gap-6 md:grid-cols-3">

            <div>

              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Total Resources
              </p>

              <h3 className="mt-2 text-3xl font-semibold text-white">
                184
              </h3>

            </div>

            <div>

              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Monthly Spend
              </p>

              <h3 className="mt-2 text-3xl font-semibold text-white">
                ₹108.9K
              </h3>

            </div>

            <div>

              <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
                Overall Health
              </p>

              <div className="mt-2 flex items-center gap-3">

                <span className="text-3xl font-semibold text-white">
                  96%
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
                  Excellent
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </motion.section>
  );
}