import type { Recommendation } from "../../dashboard/services/recommendation.service";

import RecommendationCard from "./RecommendationCard";

interface Props {
  recommendations: Recommendation[];
}

export default function RecommendationList({
  recommendations,
}: Props) {
  if (recommendations.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 p-12 text-center">
        <h3 className="text-xl font-semibold text-white">
          No Recommendations Found
        </h3>

        <p className="mt-3 text-slate-400">
          There are currently no AI recommendations available.
        </p>
      </div>
    );
  }

  return (
    <>
      <p className="mb-5 text-sm text-slate-400">
        Showing{" "}
        <span className="font-semibold text-white">
          {recommendations.length}
        </span>{" "}
        recommendation
        {recommendations.length !== 1 ? "s" : ""}
      </p>

      <div className="space-y-6">
        {recommendations.map((recommendation) => (
          <RecommendationCard
            key={recommendation.id}
            recommendation={recommendation}
          />
        ))}
      </div>
    </>
  );
}