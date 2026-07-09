import { motion } from "framer-motion";
import {
  Bot,
  Sparkles,
  Send,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import useExecutiveSummary from "../../hooks/useExecutiveSummary";

export default function AIAssistant() {
  const {
    summary,
    loading,
    error,
  } = useExecutiveSummary();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex h-[420px] items-center justify-center rounded-[30px] border border-white/10 bg-[#111827]">
        <Loader2
          className="animate-spin text-cyan-400"
          size={28}
        />
      </div>
    );
  }

  if (error || !summary) {
    
    return (
      <div className="rounded-[30px] border border-red-500/20 bg-red-500/10 p-6 text-center text-red-300">
        {error ?? "Unable to load AI Assistant."}
      </div>
    );
  }
    const recommendation = summary.recommendations?.[0];

    const explainability = recommendation?.explainability;

    const forecast = recommendation?.forecast;
  return (
    <motion.section
      initial={{
        opacity: 0,
        x: 18,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        duration: 0.45,
      }}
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
      <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-violet-500/10 blur-[110px]" />

      <div className="absolute -left-16 bottom-0 h-40 w-40 rounded-full bg-cyan-500/10 blur-[100px]" />

      <div className="relative z-10">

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
                  Live
                </span>

              </div>

              <p className="mt-1 text-xs text-slate-500">
                Executive Advisor
              </p>

            </div>

          </div>

        </div>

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
              Executive Summary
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
            {summary.executive_message}
          </p>

        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">

            <p className="text-xs text-slate-500">
              Monthly Savings
            </p>

            <p className="mt-2 text-2xl font-bold text-emerald-400">
              ₹{summary.total_monthly_savings.toLocaleString("en-IN")}
            </p>

          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">

            <p className="text-xs text-slate-500">
              AI Score
            </p>

            <p className="mt-2 text-2xl font-bold text-cyan-300">
              {summary.average_optimization_score}%
            </p>

          </div>

        </div>
                <div className="mt-5">

          <div
            className="
              rounded-2xl
              border
              border-white/10
              bg-white/[0.04]
              p-4
            "
          >

            <div className="flex items-center gap-2">

              <Sparkles
                size={14}
                className="text-cyan-400"
              />

              <span className="text-sm font-semibold text-white">
                AI Explainability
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
              {explainability?.executive_summary ?? "No executive summary available."}
            </p>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="mt-5 space-y-2.5">

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate("/executive-summary")}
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
                Business Impact
              </p>

              <p className="mt-1 text-[11px] text-cyan-100/80">
                AI-generated executive insights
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
            onClick={() => navigate("/recommendations")}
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
                Optimization Summary
              </p>

              <p className="mt-1 text-[11px] text-slate-500">
                Generated from AI explainability
              </p>

            </div>

            <ArrowRight
              size={16}
              className="text-slate-400"
            />

          </motion.button>

        </div>

        {/* Suggested Prompts */}

        <div className="mt-6">

          <p
            className="
              mb-3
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
              "Explain Recommendation",
              "Business Impact",
              "Forecast Savings",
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
              ROI: {forecast?.roi_level ?? "-"}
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

          <div
            className="
              mt-5
              rounded-2xl
              border
              border-cyan-500/20
              bg-gradient-to-r
              from-cyan-500/10
              to-indigo-500/10
              p-4
            "
          >

            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Annual Savings Projection
            </p>

            <h3 className="mt-2 text-3xl font-bold text-white">
              ₹
              {summary.total_yearly_savings.toLocaleString("en-IN")}
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-300">
              {explainability?.business_impact ?? "No business impact available."}
            </p>

          </div>

        </div>

      </div>

    </motion.section>
  );
}