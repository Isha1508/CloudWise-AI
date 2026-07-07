import { motion } from "framer-motion";
import {
  ArrowRight,
  BrainCircuit,
  IndianRupee,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function AIInsightCard() {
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
        duration: 0.6,
      }}
      whileHover={{
        y: -5,
      }}
      className="
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-cyan-500/20
        bg-gradient-to-br
        from-cyan-500/10
        via-slate-900/80
        to-indigo-500/10
        p-8
        backdrop-blur-2xl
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
          bg-cyan-500/20
          blur-[120px]
        "
      />

      <div className="relative z-10">

        <div className="flex items-center gap-3">

          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-cyan-500/15
            "
          >
            <BrainCircuit
              className="text-cyan-400"
              size={30}
            />
          </div>

          <div>

            <h2 className="text-xl font-semibold text-white">

              AI Recommendation

            </h2>

            <p className="text-sm text-slate-400">

              Generated from your backend

            </p>

          </div>

        </div>

        {/* Savings */}

        <div className="mt-8 flex items-center gap-4">

          <IndianRupee
            className="text-emerald-400"
            size={24}
          />

          <div>

            <p className="text-sm text-slate-400">

              Estimated Yearly Savings

            </p>

            <h3 className="text-4xl font-bold text-emerald-400">

              ₹97,200

            </h3>

          </div>

        </div>

        {/* Recommendation */}

        <div
          className="
            mt-8
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-5
          "
        >

          <p className="text-sm text-slate-400">

            AI Recommendation

          </p>

          <div className="mt-3 flex items-center gap-3">

            <span className="font-semibold text-white">

              t3.xlarge

            </span>

            <ArrowRight className="text-cyan-400" />

            <span className="font-semibold text-emerald-400">

              t3.medium

            </span>

          </div>

        </div>

        {/* Confidence */}

        <div className="mt-8 grid grid-cols-2 gap-4">

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-5
            "
          >

            <Sparkles
              className="text-cyan-400"
              size={22}
            />

            <p className="mt-3 text-sm text-slate-400">

              Confidence

            </p>

            <h3 className="mt-2 text-3xl font-bold text-white">

              97%

            </h3>

          </div>

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-5
            "
          >

            <ShieldCheck
              className="text-emerald-400"
              size={22}
            />

            <p className="mt-3 text-sm text-slate-400">

              Risk

            </p>

            <h3 className="mt-2 text-3xl font-bold text-emerald-400">

              Low

            </h3>

          </div>

        </div>

      </div>

    </motion.div>
  );
}