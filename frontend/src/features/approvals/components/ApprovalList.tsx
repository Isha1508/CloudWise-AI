import type { Recommendation } from "../../dashboard/services/recommendation.service";

import ApprovalCard from "./ApprovalCard";

interface Props {
  recommendations: Recommendation[];
  onRefresh: () => Promise<void>;
}

export default function ApprovalList({
  recommendations,
  onRefresh,
}: Props) {
  if (recommendations.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-white/10 p-12 text-center">
        <h2 className="text-2xl font-semibold text-white">
          No Pending Approvals
        </h2>

        <p className="mt-3 text-slate-400">
          All recommendations have already been reviewed.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
  {recommendations.map((recommendation) => (
    <ApprovalCard
      key={recommendation.id}
      recommendation={recommendation}
      onRefresh={onRefresh}
    />
  ))}
</div>
  );
}