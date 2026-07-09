import { Sparkles } from "lucide-react";

interface Props {
  totalRecommendations: number;
}

export default function RecommendationHeader({
  totalRecommendations,
}: Props) {
  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <div className="flex items-center gap-3">
          <Sparkles
            className="text-cyan-400"
            size={24}
          />

          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-cyan-400">
              AI Engine
            </p>

            <h1 className="mt-1 text-4xl font-bold text-white">
              Recommendations
            </h1>
          </div>
        </div>

        <p className="mt-4 max-w-2xl text-slate-400">
          AI-generated cloud optimization recommendations with projected
          savings, confidence scores, and implementation status.
        </p>
      </div>

      <div
        className="
          rounded-2xl
          border
          border-cyan-500/20
          bg-cyan-500/10
          px-6
          py-4
        "
      >
        <p className="text-xs uppercase tracking-wider text-cyan-300">
          Recommendations
        </p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          {totalRecommendations}
        </h2>
      </div>
    </div>
  );
}