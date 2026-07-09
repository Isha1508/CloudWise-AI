import { motion } from "framer-motion";

import RecommendationHeader from "../components/RecommendationHeader";
import RecommendationStats from "../components/RecommendationStats";
import RecommendationFilters from "../components/RecommendationFilters";
import RecommendationList from "../components/RecommendationList";
import PageSkeleton from "@/components/common/PageSkeleton";
import { useRecommendations } from "../hooks/useRecommendations";

export default function RecommendationsPage() {
  const {
    recommendations,

    loading,
    error,

    search,
    setSearch,

    totalRecommendations,
    totalMonthlySavings,
    averageConfidence,
    acceptedRecommendations,
  } = useRecommendations();

  if (loading) {
  return <PageSkeleton />;
}
  if (error) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
          <p className="font-medium text-red-400">
            {error}
          </p>
        </div>
      </div>
    );
  }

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
      <RecommendationHeader
        totalRecommendations={
          totalRecommendations
        }
      />

      <RecommendationStats
        totalRecommendations={
          totalRecommendations
        }
        totalMonthlySavings={
          totalMonthlySavings
        }
        averageConfidence={
          averageConfidence
        }
        acceptedRecommendations={
          acceptedRecommendations
        }
      />

      <RecommendationFilters
        search={search}
        onSearchChange={setSearch}
      />

      <RecommendationList
        recommendations={recommendations}
      />
    </motion.div>
  );
}