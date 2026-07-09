import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import useRecommendations from "../../hooks/useRecommendations";

export default function TopRecommendations() {
  const {
  recommendations,
  loading,
  error,
} = useRecommendations();

  const navigate = useNavigate();

const applyAll = () => {
  toast.success(
    "Review recommendations before approval."
  );

  navigate("/recommendations");
};

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-center py-10">
          <Loader2
            className="animate-spin text-cyan-400"
            size={24}
          />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-3xl border border-red-500/20 bg-red-500/10 p-6 text-center text-red-300">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-cyan-400">
            AI INSIGHTS
          </p>

          <h2 className="mt-2 text-3xl font-bold leading-tight text-white">
            Optimization
            <br />
            Opportunities
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Highest impact recommendations
          </p>
        </div>

        <button
          onClick={() => navigate("/recommendations")}
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-5
            py-3
            text-sm
            text-cyan-300
            transition
            hover:bg-white/10
          "
        >
          View All
        </button>
      </div>

      <div className="space-y-4">
        {recommendations.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{
              y: -3,
              scale: 1.01,
            }}
            className="
              rounded-3xl
              border
              border-white/10
              bg-[#151D2F]
              p-5
            "
          >
            <div className="flex items-start justify-between">
              <div className="flex gap-4">
                <div
                  className={`
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-2xl
                    ${item.glow}
                  `}
                >
                  <Cpu
                    size={22}
                    className={item.color}
                  />
                </div>

                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold text-white">
                      {item.title}
                    </h3>

                    <span
                      className={`
                        rounded-full
                        border
                        px-3
                        py-1
                        text-[10px]
                        font-semibold
                        uppercase
                        ${item.badge}
                      `}
                    >
                      {item.priority}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-400">
                    {item.description}
                  </p>
                                    <div className="mt-4 flex items-center gap-6">
                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">
                        Monthly Savings
                      </p>

                      <p className="mt-1 text-lg font-bold text-emerald-400">
                        {item.savings}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-wide text-slate-500">
                        Confidence
                      </p>

                      <p className="mt-1 text-base font-semibold text-white">
                        {item.confidence}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 border-t border-white/5 pt-4">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wide text-slate-500">
                  Status
                </span>

                <span
                  className={`
                    rounded-full
                    px-3
                    py-1
                    text-xs
                    font-medium

                    ${
                      item.status === "Approved"
                        ? "bg-emerald-500/15 text-emerald-300"

                        : item.status === "Rejected"
                        ? "bg-red-500/15 text-red-300"

                        : "bg-amber-500/15 text-amber-300"
                    }
                  `}
                >
                  {item.status}
                </span>
              </div>

              <button
                onClick={() => navigate("/recommendations")}
                className="
                  group
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-2xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-500
                  py-3
                  font-medium
                  text-white
                  transition
                  hover:shadow-lg
                  hover:shadow-cyan-500/20
                "
              >
                Review Recommendation

                <ArrowRight
                  size={17}
                  className="
                    transition-transform
                    group-hover:translate-x-1
                  "
                />
              </button>
            </div>
          </motion.div>
        ))}

        {recommendations.length === 0 && (
          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-[#151D2F]
              py-10
              text-center
            "
          >
            <Cpu
              className="mx-auto mb-4 text-slate-500"
              size={36}
            />

            <h3 className="text-lg font-semibold text-white">
              No Recommendations
            </h3>

            <p className="mt-2 text-sm text-slate-400">
              CloudWise AI didn't find any optimization
              opportunities.
            </p>
          </div>
        )}
              </div>

      <div
        className="
          rounded-3xl
          border
          border-cyan-500/20
          bg-gradient-to-r
          from-cyan-500/10
          via-blue-500/5
          to-transparent
          p-5
        "
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Estimated Monthly Savings
            </p>

            <div className="mt-2 flex items-center gap-3">
              <span className="text-3xl font-bold text-white">
                {recommendations
                  .reduce((sum, item) => {
                    const value = Number(
                      item.savings
                        .replace("₹", "")
                        .replace("/mo", "")
                        .replace(/,/g, "")
                    );

                    return sum + value;
                  }, 0)
                  .toLocaleString("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                  })}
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
                {recommendations.length} Active
              </span>
            </div>
          </div>

          <button
            onClick={applyAll}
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
              transition
              hover:scale-[1.02]
            "
          >
            Apply All
          </button>
        </div>
      </div>
    </div>
  );
}