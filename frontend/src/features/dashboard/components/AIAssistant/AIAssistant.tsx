import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Send,
  ArrowRight,
} from "lucide-react";

export default function AIAssistant() {
  return (
    <motion.section
      initial={{ opacity: 0, x: 18 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.45 }}
      className="
        relative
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

      <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-violet-500/10 blur-[110px]" />

      <div className="absolute -left-16 bottom-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="relative z-10">

        {/* Header */}

        <div className="flex items-start justify-between">

          <div className="flex items-center gap-3">

            <div
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-br
                from-violet-500
                via-indigo-500
                to-cyan-500
              "
            >
              <Bot
                size={18}
                className="text-white"
              />
            </div>

            <div>

              <div className="flex items-center gap-2">

                <h2 className="text-lg font-semibold text-white">
                  CloudWise AI
                </h2>

                <span
                  className="
                    rounded-full
                    bg-violet-500/15
                    px-2
                    py-0.5
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-wider
                    text-violet-300
                  "
                >
                  Beta
                </span>

              </div>

              <p className="mt-1 text-xs text-slate-500">
                Infrastructure Advisor
              </p>

            </div>

          </div>

        </div>

        {/* AI Summary */}

        <div
          className="
            mt-5
            rounded-2xl
            border
            border-cyan-500/20
            bg-gradient-to-br
            from-cyan-500/10
            via-slate-900/20
            to-violet-500/10
            p-4
          "
        >

          <div className="flex items-center gap-2">

            <Sparkles
              size={15}
              className="text-cyan-400"
            />

            <span className="text-sm font-semibold text-cyan-300">
              AI Summary
            </span>

          </div>

          <p
            className="
              mt-3
              text-[13px]
              leading-6
              text-slate-300
            "
          >
            Found
            <span className="font-semibold text-white">
              {" "}42 optimization opportunities
            </span>
            with estimated monthly savings of
            <span className="font-semibold text-emerald-400">
              {" "}₹14,220.
            </span>
          </p>

        </div>

        {/* Quick Actions */}

        <div className="mt-4 space-y-2.5">

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              flex
              w-full
              items-center
              justify-between
              rounded-xl
              bg-gradient-to-r
              from-violet-600
              via-indigo-600
              to-cyan-600
              px-4
              py-3
            "
          >
            <div>

              <p className="text-sm font-semibold text-white">
                Top Recommendations
              </p>

              <p className="mt-1 text-[11px] text-cyan-100/80">
                Highest impact optimizations
              </p>

            </div>

            <ArrowRight
              size={16}
              className="text-white"
            />

          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="
              flex
              w-full
              items-center
              justify-between
              rounded-xl
              border
              border-white/10
              bg-white/[0.04]
              px-4
              py-3
            "
          >
            <div>

              <p className="text-sm font-medium text-white">
                Explain Waste Score
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                AI reasoning behind recommendations
              </p>

            </div>

            <ArrowRight
              size={16}
              className="text-slate-400"
            />

          </motion.button>

        </div>

        <div className="flex-1" />
                {/* Suggested Prompts */}

        <div className="mt-5">

          <p
            className="
              mb-2
              text-[11px]
              uppercase
              tracking-[0.2em]
              text-slate-500
            "
          >
            Suggested
          </p>

          <div className="flex flex-wrap gap-2">

            {[
              "Idle Resources",
              "Reduce EC2 Cost",
              "Monthly Report",
            ].map((prompt) => (

              <motion.button
                key={prompt}
                whileHover={{
                  y: -2,
                }}
                whileTap={{
                  scale: 0.97,
                }}
                className="
                  rounded-full
                  border
                  border-white/10
                  bg-white/[0.04]
                  px-3
                  py-2
                  text-[11px]
                  text-slate-300
                  transition
                  hover:border-cyan-400/30
                  hover:text-white
                "
              >
                {prompt}
              </motion.button>

            ))}

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-6">

          <div className="mb-3 flex items-center justify-between">

            <div className="flex items-center gap-2">

              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.5, 1, 0.5],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
                className="h-2 w-2 rounded-full bg-emerald-400"
              />

              <span className="text-[11px] text-emerald-400">
                AI Online
              </span>

            </div>

            <span className="text-[11px] text-slate-500">
              ~0.8s response
            </span>

          </div>

          <div
            className="
              flex
              items-center
              gap-3
              rounded-xl
              border
              border-white/10
              bg-white/[0.04]
              px-3
              py-3
              backdrop-blur-xl
              transition
              focus-within:border-cyan-400/40
            "
          >

            <input
              placeholder="Ask CloudWise AI..."
              className="
                flex-1
                bg-transparent
                text-sm
                text-white
                outline-none
                placeholder:text-slate-500
              "
            />

            <motion.button
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-r
                from-violet-500
                via-indigo-500
                to-cyan-500
                shadow-[0_10px_25px_rgba(79,70,229,.35)]
              "
            >
              <Send
                size={17}
                className="text-white"
              />
            </motion.button>

          </div>

        </div>

      </div>

    </motion.section>
  );
}