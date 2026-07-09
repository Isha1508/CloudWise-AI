import { motion } from "framer-motion";

import ExecutiveHeader from "../components/ExecutiveHeader";
import ExecutiveStats from "../components/ExecutiveStats";
import ExecutiveMessage from "../components/ExecutiveMessage";
import ExecutiveInsights from "../components/ExecutiveInsights";
import ForecastCard from "../components/ForecastCard";

import { useExecutiveSummary } from "../hooks/useExecutiveSummary";
import PageSkeleton from "@/components/common/PageSkeleton";
export default function ExecutiveSummaryPage() {
  const {
    summary,
    loading,
    error,
  } = useExecutiveSummary();

  if (loading) {
  return <PageSkeleton />;
}

  if (error || !summary) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
          <p className="font-medium text-red-400">
            {error ?? "Unable to load executive summary."}
          </p>
        </div>
      </div>
    );
  }

  const recommendation = summary.recommendations[0];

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
        duration: 0.4,
      }}
      className="space-y-8"
    >
      <ExecutiveHeader
        score={summary.average_optimization_score}
      />

      <ExecutiveStats
        totalResources={summary.total_resources}
        monthlySavings={summary.total_monthly_savings}
        yearlySavings={summary.total_yearly_savings}
        optimizationScore={summary.average_optimization_score}
      />

      <ExecutiveMessage
        message={summary.executive_message}
      />

      {recommendation && (
        <>
          <ExecutiveInsights
            explainability={
              recommendation.explainability
            }
          />

          <ForecastCard
            forecast={recommendation.forecast}
          />
        </>
      )}
    </motion.div>
  );
}