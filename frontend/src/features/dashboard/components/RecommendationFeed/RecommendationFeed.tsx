import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  CheckCircle2,
} from "lucide-react";

import useRecommendations from "../../hooks/useRecommendations";

export default function RecommendationFeed() {
  const {
    recommendations,
    loading,
    error,
  } = useRecommendations();

  if (loading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-8 text-center text-slate-400">
        Loading recommendations...
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-8 text-center text-red-300">
        {error}
      </div>
    );
  }

  if (!recommendations.length) {
    return (
      <div className="rounded-3xl border border-white/10 bg-[#111827]/80 p-8 text-center text-slate-400">
        No recommendations available.
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      {recommendations.map((item) => (
        <motion.div
          key={item.id}
          whileHover={{
            y: -2,
            scale: 1.01,
          }}
          className="rounded-3xl border border-white/10 bg-[#111827]/80 p-5 backdrop-blur-xl"
        >
          <div className="flex items-start justify-between">
            <div className="flex gap-4">
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.glow}`}
              >
                <Cpu
                  className={item.color}
                  size={22}
                />
              </div>

              <div>
                <h3 className="text-base font-semibold text-white">
                  {item.title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  {item.description}
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <CheckCircle2
                    size={16}
                    className="text-emerald-400"
                  />

                  <span className="text-xs text-slate-400">
                    Confidence
                  </span>

                  <span className="text-sm font-semibold text-white">
                    {item.confidence}
                  </span>
                </div>
              </div>
            </div>

            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${item.badge}`}
            >
              {item.priority}
            </span>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500">
                Estimated Savings
              </p>

              <p className="mt-1 text-lg font-bold text-emerald-400">
                {item.savings}
              </p>
            </div>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-cyan-500/15
                px-4
                py-2
                text-sm
                font-medium
                text-cyan-300
                transition
                hover:bg-cyan-500/25
              "
            >
              Review

              <ArrowRight size={16} />
            </button>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}