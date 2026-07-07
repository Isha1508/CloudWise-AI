import { motion } from "framer-motion";
import {
  Sparkles,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  Clock3,
} from "lucide-react";

const recommendations = [
  {
    id: 1,
    title: "Resize EC2 Instance",
    description: "t3.xlarge → t3.medium",
    savings: "₹6,900/mo",
    confidence: "97%",
    priority: "High",
    icon: AlertTriangle,
    color: "text-amber-400",
    badge:
      "bg-amber-500/15 text-amber-300 border-amber-500/20",
    glow: "bg-amber-500/10",
  },
  {
    id: 2,
    title: "Delete Idle EBS Volume",
    description: "Unused for 34 days",
    savings: "₹1,140/mo",
    confidence: "100%",
    priority: "Safe",
    icon: CheckCircle2,
    color: "text-emerald-400",
    badge:
      "bg-emerald-500/15 text-emerald-300 border-emerald-500/20",
    glow: "bg-emerald-500/10",
  },
  {
    id: 3,
    title: "Stop Development VM",
    description: "Idle after office hours",
    savings: "₹2,360/mo",
    confidence: "94%",
    priority: "Medium",
    icon: Clock3,
    color: "text-cyan-400",
    badge:
      "bg-cyan-500/15 text-cyan-300 border-cyan-500/20",
    glow: "bg-cyan-500/10",
  },
];

export default function TopRecommendations() {
  return (
    <motion.section
      initial={{
        opacity: 0,
        y: 18,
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
      flex
      h-full
      min-h-[720px]
      flex-col
      overflow-hidden
      rounded-[30px]
      border
      border-white/10
      bg-gradient-to-br
      from-[#111827]
      via-[#0f172a]
      to-[#101827]
      p-5
      shadow-[0_18px_45px_rgba(0,0,0,.45)]
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -right-16
          -top-16
          h-48
          w-48
          rounded-full
          bg-cyan-500/10
          blur-[100px]
        "
      />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-start justify-between">

          <div>

            <div className="flex items-center gap-2">

              <Sparkles
                size={15}
                className="text-cyan-400"
              />

              <span
                className="
                  text-[11px]
                  font-medium
                  uppercase
                  tracking-[0.25em]
                  text-cyan-400
                "
              >
                AI Insights
              </span>

            </div>

            <h2
              className="
                mt-3
                text-[25px]
                font-semibold
                leading-none
                text-white
              "
            >
              Optimization Opportunities
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Highest impact recommendations
            </p>

          </div>

          <button
            className="
              rounded-xl
              border
              border-white/10
              bg-white/[0.04]
              px-4
              py-2
              text-sm
              text-cyan-300
              transition
              hover:bg-white/[0.07]
            "
          >
            View All
          </button>

        </div>

        {/* Cards */}

        <div className="mt-5 space-y-4">

          {recommendations.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 12,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * .08,
                }}
                whileHover={{
                  y: -2,
                }}
                className="
                  group
                  relative
                  overflow-visible
                  rounded-2xl
                  border
                  border-white/10
                  bg-white/[0.035]
                  px-4
                  py-4
                  backdrop-blur-xl
                "
              >
                <div
                  className={`
                    absolute
                    -right-10
                    -top-10
                    h-24
                    w-24
                    rounded-full
                    blur-[70px]
                    ${item.glow}
                  `}
                />

                <div className="relative z-10 flex h-full flex-col">

                  <div className="flex items-start justify-between">

                    <div className="flex gap-3">

                      <div
                        className={`
                          flex
                          h-10
                          w-10
                          items-center
                          justify-center
                          rounded-xl
                          ${item.glow}
                        `}
                      >
                        <Icon
                          size={19}
                          className={item.color}
                        />
                      </div>

                      <div>

                        <h3
                          className="
                            text-[15px]
                            font-semibold
                            text-white
                          "
                        >
                          {item.title}
                        </h3>

                        <p
                          className="
                            mt-1
                            text-[13px]
                            text-slate-400
                          "
                        >
                          {item.description}
                        </p>

                      </div>

                    </div>

                    <span
                      className={`
                        rounded-full
                        border
                        px-2.5
                        py-1
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-wider
                        ${item.badge}
                      `}
                    >
                      {item.priority}
                    </span>

                  </div>
                                    {/* Metrics */}

                  <div className="mt-4 grid grid-cols-2 gap-3">

                    <div>

                      <p className="text-[11px] text-slate-500">
                        Monthly Savings
                      </p>

                      <p className="mt-1 text-base font-semibold text-emerald-400">
                        {item.savings}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="text-[11px] text-slate-500">
                        Confidence
                      </p>

                      <p className="mt-1 text-base font-semibold text-white">
                        {item.confidence}
                      </p>

                    </div>

                  </div>

                  {/* Divider */}

                  <div className="my-4 h-px bg-white/6" />

                  {/* Footer */}

                  <div className="flex items-center justify-between">

                    <span className="text-xs text-slate-500">
                      AI verified recommendation
                    </span>

                    <motion.button
                      whileHover={{
                        x: 3,
                      }}
                      whileTap={{
                        scale: 0.97,
                      }}
                      className="
                        flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-cyan-500/10
                        px-3
                        py-2
                        text-sm
                        font-medium
                        text-cyan-300
                        transition
                        hover:bg-cyan-500/20
                      "
                    >
                      Review

                      <ArrowRight
                        size={15}
                        className="
                          transition-transform
                          group-hover:translate-x-1
                        "
                      />

                    </motion.button>

                  </div>

                </div>

              </motion.div>

            );

          })}

        </div>

        {/* Summary */}

        <div
          className="
            mt-7
            pt-5
            rounded-2xl
            border
            border-cyan-500/20
            bg-gradient-to-r
            from-cyan-500/10
            via-indigo-500/5
            to-transparent
            p-5
          "
        >

          <div className="flex items-center justify-between">

            <div>

              <p
                className="
                  text-[11px]
                  uppercase
                  tracking-[0.2em]
                  text-slate-400
                "
              >
                Estimated Monthly Savings
              </p>

              <div className="mt-1 flex items-center gap-3">

                <span className="text-3xl font-bold text-white">
                  ₹10,400
                </span>

                <span
                  className="
                    rounded-full
                    bg-emerald-500/15
                    px-3
                    py-1
                    text-sm
                    font-semibold
                    text-emerald-400
                  "
                >
                  +31%
                </span>

              </div>

            </div>

            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.97,
              }}
              className="
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                via-blue-500
                to-indigo-500
                px-5
                py-3
                text-sm
                font-semibold
                text-white
                shadow-[0_10px_30px_rgba(34,211,238,.35)]
              "
            >
              Apply All
            </motion.button>

          </div>

        </div>

      </div>

    </motion.section>
  );
}