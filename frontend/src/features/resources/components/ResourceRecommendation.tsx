import {
  CheckCircle2,
  AlertTriangle,
  TrendingDown,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import type { Resource } from "../../dashboard/services/resource.service";

interface Props {
  resource: Resource;
}

export default function ResourceRecommendation({
  resource,
}: Props) {
  const navigate = useNavigate();

  const utilization = Math.max(
    resource.cpu_percent,
    resource.ram_percent
  );

  const recommendation =
    utilization < 15
      ? {
          icon: TrendingDown,
          title: "Stop or Downsize",
          description:
            "Very low utilization detected. Consider stopping or downsizing this resource.",
          className:
            "border-red-500/20 bg-red-500/10 text-red-400",
        }
      : utilization < 50
      ? {
          icon: AlertTriangle,
          title: "Review Resource",
          description:
            "Moderate utilization. Check if this resource can be resized.",
          className:
            "border-amber-500/20 bg-amber-500/10 text-amber-400",
        }
      : {
          icon: CheckCircle2,
          title: "Healthy",
          description:
            "Resource utilization is within an acceptable range.",
          className:
            "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
        };

  const Icon = recommendation.icon;

  return (
    <div
      className={`mt-6 rounded-2xl border p-5 ${recommendation.className}`}
    >
      <div className="flex items-start justify-between gap-6">
        <div className="flex items-start gap-3">
          <Icon size={20} />

          <div>
            <h4 className="font-semibold">
              {recommendation.title}
            </h4>

            <p className="mt-1 text-sm opacity-80">
              {recommendation.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() =>
              navigate("/recommendations")
            }
            className="
              flex
              items-center
              gap-2
              rounded-xl
              border
              border-white/20
              bg-white/10
              px-4
              py-2
              text-sm
              font-medium
              text-white
              transition-all
              duration-300
              hover:bg-white/20
            "
          >
            <ArrowRight size={16} />
            View Recommendation
          </button>

          <button
            onClick={() =>
              navigate("/recommendations")
            }
            className="
              rounded-xl
              bg-gradient-to-r
              from-cyan-500
              via-sky-500
              to-indigo-500
              px-4
              py-2
              text-sm
              font-semibold
              text-white
              shadow-[0_10px_30px_rgba(34,211,238,.25)]
              transition-all
              duration-300
              hover:-translate-y-0.5
            "
          >
            Optimize
          </button>
        </div>
      </div>
    </div>
  );
}