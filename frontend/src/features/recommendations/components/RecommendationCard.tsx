import type { ReactNode } from "react";

import {
  TrendingDown,
  ShieldCheck,
  IndianRupee,
  Sparkles,
} from "lucide-react";

import type { Recommendation } from "../../dashboard/services/recommendation.service";
import { formatCurrency } from "../../dashboard/utils/formatters";
import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

import approvalService from "../../dashboard/services/approval.service";
interface Props {
  recommendation: Recommendation;
}

export default function RecommendationCard({
  recommendation,
}: Props) {
  const statusColor =
    recommendation.status === "Accepted"
      ? "bg-emerald-500/15 text-emerald-400"
      : recommendation.status === "Rejected"
      ? "bg-red-500/15 text-red-400"
      : "bg-amber-500/15 text-amber-400";

  const riskColor =
    recommendation.risk === "Low"
      ? "bg-emerald-500/15 text-emerald-400"
      : recommendation.risk === "Medium"
      ? "bg-amber-500/15 text-amber-400"
      : "bg-red-500/15 text-red-400";

  const metadata = recommendation.metadata ?? {};
  const navigate = useNavigate();

const [submitting, setSubmitting] = useState(false);

const handleApprove = async () => {
  try {
    setSubmitting(true);

    await approvalService.approve(recommendation.id);

    toast.success("Recommendation approved.");

    navigate("/approval-workflow");
  } catch {
    toast.error("Failed to approve recommendation.");
  } finally {
    setSubmitting(false);
  }
};

const handleReject = async () => {
  try {
    setSubmitting(true);

    await approvalService.reject(recommendation.id);

    toast.success("Recommendation rejected.");

    navigate("/approval-workflow");
  } catch {
    toast.error("Failed to reject recommendation.");
  } finally {
    setSubmitting(false);
  }
};

  return (
    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        p-7
        shadow-[0_15px_50px_rgba(0,0,0,.35)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/20
        hover:shadow-[0_20px_60px_rgba(34,211,238,.18)]
      "
    >
      {/* Header */}

<div className="flex items-start justify-between gap-6">

  <div className="flex-1">

    <div className="flex items-center gap-3">

      <div
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-2xl
          border
          border-cyan-400/20
          bg-cyan-500/10
          shadow-[0_0_25px_rgba(34,211,238,0.18)]
        "
      >
        <Sparkles
          size={20}
          className="text-cyan-300"
        />
      </div>

      <div>

        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
          AI Optimization Proposal
        </p>

        <h2 className="mt-1 text-3xl font-bold text-white">
  {recommendation.recommendation_title}
</h2>

<div className="mt-3 flex flex-wrap gap-2">

  <span className="rounded-full border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-300">

    {recommendation.optimization_type}

  </span>

  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold ${
      recommendation.priority === "Critical"
        ? "bg-red-500/15 text-red-400"
        : recommendation.priority === "High"
        ? "bg-orange-500/15 text-orange-300"
        : recommendation.priority === "Medium"
        ? "bg-amber-500/15 text-amber-300"
        : "bg-emerald-500/15 text-emerald-300"
    }`}
  >
    {recommendation.priority}
  </span>

</div>

      </div>

    </div>

    <div className="mt-8 flex flex-wrap items-center gap-4">

      <div className="rounded-2xl border border-cyan-400/20 bg-cyan-500/10 px-6 py-5">

  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
    Recommended Instance
  </p>

  <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
    {recommendation.recommended_instance}
  </h3>

</div>

    </div>

    <div className="mt-8">

      <p className="text-xs uppercase tracking-[0.22em] text-emerald-400">
        Estimated Monthly Savings
      </p>

      <h2 className="mt-2 text-5xl font-bold text-emerald-400">
        ₹{formatCurrency(recommendation.monthly_savings)}
      </h2>

    </div>

  </div>

  <span
    className={`rounded-full px-5 py-2 text-sm font-semibold ${statusColor}`}
  >
    {recommendation.status}
  </span>

</div>
      {/* AI Confidence */}

<div
  className="
    mt-10
    rounded-3xl
    border
    border-white/10
    bg-white/5
    p-6
    backdrop-blur-lg
  "
>

  <div className="flex items-center justify-between">

    <div>

      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
        AI Confidence Score
      </p>

      <p className="mt-2 text-sm text-slate-400">
        Based on utilization history, pricing analysis and optimization
        policies.
      </p>

    </div>

    <div className="text-right">

      <p className="text-5xl font-bold text-cyan-300">
        {recommendation.confidence}%
      </p>

      <p className="text-sm text-slate-500">
        Confidence
      </p>

    </div>

  </div>

  <div className="mt-6">

    <div className="h-3 overflow-hidden rounded-full bg-white/5">

      <div
        className="
          h-full
          rounded-full
          bg-gradient-to-r
          from-cyan-400
          via-sky-400
          to-indigo-500
          shadow-[0_0_18px_rgba(34,211,238,0.45)]
          transition-all
          duration-1000
        "
        style={{
          width: `${recommendation.confidence}%`,
        }}
      />

    </div>

  </div>

  <div className="mt-6 grid grid-cols-3 gap-4">

    <div className="rounded-2xl bg-white/5 p-4">

      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
        Utilization
      </p>

      <p className="mt-2 font-semibold text-white">
        Verified
      </p>

    </div>

    <div className="rounded-2xl bg-white/5 p-4">

      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
        Pricing
      </p>

      <p className="mt-2 font-semibold text-white">
        Current
      </p>

    </div>

    <div className="rounded-2xl bg-white/5 p-4">

      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
        Policy
      </p>

      <p className="mt-2 font-semibold text-white">
        Balanced
      </p>

    </div>

  </div>

</div>
      {/* Key Metrics */}

<div className="mt-10">

  <div className="mb-5 flex items-center gap-3">

    <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)]" />

    <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
      Financial Impact
    </p>

  </div>

  <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

    <Metric
      icon={<IndianRupee size={22} />}
      label="Monthly Savings"
      value={`₹${formatCurrency(
        recommendation.monthly_savings
      )}`}
      color="emerald"
    />

    <Metric
      icon={<TrendingDown size={22} />}
      label="Optimized Cost"
      value={`₹${formatCurrency(
        recommendation.recommended_monthly_cost
      )}`}
      color="cyan"
    />

    <Metric
      icon={<ShieldCheck size={22} />}
      label="Annual Savings"
      value={`₹${formatCurrency(
        recommendation.yearly_savings
      )}`}
      color="violet"
    />

  </div>

</div>

      {/* Risk Assessment */}

<div className="mt-10">

  <div className="mb-4 flex items-center gap-3">

    <div className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.7)]" />

    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
      Deployment Risk
    </p>

  </div>

  <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 p-6">

    <div>

      <p className="text-sm text-slate-400">
        Estimated operational impact
      </p>

      <h3 className="mt-2 text-2xl font-bold text-white">
        {recommendation.risk} Risk
      </h3>

    </div>

    <span
      className={`rounded-full px-5 py-2 text-sm font-semibold ${riskColor}`}
    >
      {recommendation.risk}
    </span>

  </div>

</div>
      {/* AI Analysis */}

<div
  className="
    mt-10
    relative
    overflow-hidden
    rounded-3xl
    border
    border-cyan-500/20
    bg-cyan-500/5
    p-6
    backdrop-blur-xl
  "
>

  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/5" />

  <div className="relative">

    <div className="mb-5 flex items-center gap-3">

      <Sparkles
        size={18}
        className="text-cyan-300"
      />

      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
        AI Analysis
      </p>

    </div>

    <p className="text-sm leading-8 text-slate-300">
  {typeof metadata.description === "string"
    ? metadata.description
    : recommendation.risk === "Low"
    ? "CloudWise AI predicts this optimization can be applied safely with minimal operational impact. Historical utilization patterns indicate significant over-provisioning while maintaining a high confidence score."
    : recommendation.risk === "Medium"
    ? "CloudWise AI recommends validating workload behaviour before deployment. Moderate utilization variance suggests reviewing performance after implementation."
    : "CloudWise AI detected elevated deployment risk. Carefully validate workload characteristics, traffic patterns, and production dependencies before applying this recommendation."}
</p>

  </div>

</div>
        {Object.keys(metadata).length > 0 && (

<div className="mt-10">

  <div className="mb-4">

    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">

      Optimization Details

    </p>

  </div>

  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">

    {Object.entries(metadata)
    .filter(([key]) => key !== "description")
    .map(

      ([key, value]) => (

        <div
          key={key}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >

          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">

            {key.replace(/_/g, " ")}

          </p>

          <p className="mt-2 font-medium text-white">

            {String(value)}

          </p>

        </div>

      ),

    )}

  </div>

</div>

)}
            {/* Footer */}

      <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
            Estimated Annual Savings
          </p>

          <h2 className="mt-2 text-4xl font-bold text-emerald-400">
            ₹{formatCurrency(recommendation.yearly_savings)}
          </h2>

        </div>

        <div className="flex gap-4">

          <button
  onClick={handleReject}
  disabled={submitting}
  className="
    rounded-2xl
    border
    border-red-500/20
    bg-red-500/10
    px-7
    py-3
    font-medium
    text-red-300
    transition-all
    duration-300
    hover:-translate-y-0.5
    hover:bg-red-500/20
    disabled:cursor-not-allowed
    disabled:opacity-60
  "
>
  {submitting ? "Processing..." : "Reject"}
</button>

          <button
  onClick={handleApprove}
  disabled={submitting}
  className="
    rounded-2xl
    bg-gradient-to-r
    from-cyan-500
    via-sky-500
    to-indigo-500
    px-7
    py-3
    font-semibold
    text-white
    shadow-[0_10px_30px_rgba(34,211,238,0.25)]
    transition-all
    duration-300
    hover:-translate-y-0.5
    hover:shadow-[0_14px_40px_rgba(34,211,238,0.35)]
    disabled:cursor-not-allowed
    disabled:opacity-60
  "
>
  {submitting ? "Processing..." : "Approve Recommendation"}
</button>

        </div>

      </div>

    </div>
  );
}

interface MetricProps {
  icon: ReactNode;
  label: string;
  value: string;
  color: "emerald" | "cyan" | "violet";
}

function Metric({
  icon,
  label,
  value,
  color,
}: MetricProps) {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
        backdrop-blur-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/20
        hover:bg-white/10
      "
    >
      <div
        className={`
          absolute
          inset-0
          opacity-70
          ${
            color === "emerald"
              ? "bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent"
              : color === "cyan"
              ? "bg-gradient-to-br from-cyan-500/10 via-transparent to-transparent"
              : "bg-gradient-to-br from-violet-500/10 via-transparent to-transparent"
          }
        `}
      />

      <div className="relative">

        <div className="flex items-center justify-between">

          <div
            className={`
              flex
              h-12
              w-12
              items-center
              justify-center
              rounded-2xl
              border
              ${
                color === "emerald"
                  ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                  : color === "cyan"
                  ? "border-cyan-400/20 bg-cyan-500/10 text-cyan-300"
                  : "border-violet-400/20 bg-violet-500/10 text-violet-300"
              }
            `}
          >
            {icon}
          </div>

          <span className="text-xs uppercase tracking-[0.18em] text-slate-500">
            KPI
          </span>

        </div>

        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          {label}
        </p>

        <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
          {value}
        </h3>

      </div>

    </div>
  );
}