import {
  CheckCircle2,
  XCircle,
  Sparkles,
  IndianRupee,
  TrendingDown,
} from "lucide-react";

import { useState } from "react";
import { toast } from "sonner";

import type { Recommendation } from "../../dashboard/services/recommendation.service";
import approvalService from "../../dashboard/services/approval.service";
import { formatCurrency } from "../../dashboard/utils/formatters";

interface Props {
  recommendation: Recommendation;
  onRefresh: () => Promise<void>;
}

export default function ApprovalCard({
  recommendation,
  onRefresh,
}: Props) {
  const [loading, setLoading] = useState(false);

  const handleApprove = async () => {
    try {
      setLoading(true);
      await approvalService.approve(recommendation.id);
      toast.success("Recommendation approved successfully.");
      await onRefresh();
    } catch {
      toast.error("Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async () => {
    try {
      setLoading(true);
      await approvalService.reject(recommendation.id);
      toast.success("Recommendation rejected.");
      await onRefresh();
    } catch {
      toast.error("Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const handleExecute = async () => {
    try {
      setLoading(true);
      await approvalService.execute(recommendation.id);
      toast.success("Optimization executed successfully.");
      await onRefresh();
    } catch {
      toast.error("Operation failed.");
    } finally {
      setLoading(false);
    }
  };

  const riskColor =
    recommendation.risk === "Low"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
      : recommendation.risk === "Medium"
      ? "border-amber-500/20 bg-amber-500/10 text-amber-300"
      : "border-red-500/20 bg-red-500/10 text-red-300";

  const statusColor =
    recommendation.status === "Accepted"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
      : recommendation.status === "Rejected"
      ? "border-red-500/20 bg-red-500/10 text-red-300"
      : "border-amber-500/20 bg-amber-500/10 text-amber-300";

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
        backdrop-blur-xl
        p-8
        shadow-[0_15px_50px_rgba(0,0,0,.28)]
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/20
        hover:shadow-[0_20px_60px_rgba(34,211,238,.15)]
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/5" />

      <div className="relative">

        {/* Header */}

        <div className="flex items-start justify-between gap-6">

          <div>

            <div className="flex items-center gap-4">

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-cyan-400/20
                  bg-cyan-500/10
                "
              >
                <Sparkles
                  size={22}
                  className="text-cyan-300"
                />
              </div>

              <div>

                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                  AI Approval Request
                </p>

                <h2 className="mt-1 text-3xl font-bold text-white">
                  {recommendation.recommended_instance}
                </h2>

              </div>

            </div>

          </div>

          <span
            className={`rounded-full border px-5 py-2 text-sm font-semibold ${statusColor}`}
          >
            {recommendation.status}
          </span>

        </div>

        {/* Financial Summary */}

        <div
          className="
            mt-8
            rounded-3xl
            border
            border-cyan-500/20
            bg-cyan-500/5
            p-6
          "
        >

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Estimated Monthly Savings
          </p>

          <h2 className="mt-3 text-5xl font-bold text-emerald-400">
            ₹{formatCurrency(recommendation.monthly_savings)}
          </h2>

          <p className="mt-3 text-slate-400">
            CloudWise AI estimates this optimization will safely reduce
            infrastructure costs while maintaining workload stability.
          </p>

        </div>

        {/* KPI Cards */}

        <div className="mt-8 grid gap-5 md:grid-cols-3">

          <MetricCard
            icon={<IndianRupee size={22} />}
            title="Optimized Cost"
            value={`₹${formatCurrency(
              recommendation.recommended_monthly_cost
            )}`}
            color="cyan"
          />

          <MetricCard
            icon={<TrendingDown size={22} />}
            title="Confidence"
            value={`${recommendation.confidence}%`}
            color="violet"
          />

          <div
            className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-6
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="text-xs uppercase tracking-[0.20em] text-slate-500">
                  Deployment Risk
                </p>

                <h3 className="mt-4 text-3xl font-bold text-white">
                  {recommendation.risk}
                </h3>

              </div>

              <span
                className={`rounded-full border px-4 py-2 text-sm font-semibold ${riskColor}`}
              >
                {recommendation.risk}
              </span>

            </div>

          </div>

        </div>

        {/* Action Buttons Begin Below */}

                <div className="mt-10 border-t border-white/10 pt-8">

          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Recommendation Status
              </p>

              <h3 className="mt-2 text-2xl font-bold text-white">
                {recommendation.status}
              </h3>

            </div>

            <div className="flex flex-wrap gap-4">

              {recommendation.status === "Accepted" ? (

                <button
                  onClick={handleExecute}
                  disabled={loading}
                  className="
                    flex
                    items-center
                    gap-3
                    rounded-2xl
                    bg-gradient-to-r
                    from-emerald-500
                    via-cyan-500
                    to-sky-500
                    px-7
                    py-3.5
                    font-semibold
                    text-white
                    shadow-[0_10px_30px_rgba(16,185,129,.30)]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:shadow-[0_14px_40px_rgba(16,185,129,.45)]
                    disabled:cursor-not-allowed
                    disabled:opacity-50
                  "
                >
                  <CheckCircle2 size={20} />

                  {loading
                    ? "Executing..."
                    : "Execute Optimization"}

                </button>

              ) : (

                <>
  <button
    onClick={handleReject}
    disabled={loading}
    className="
      flex
      items-center
      gap-3
      rounded-2xl
      border
      border-red-500/20
      bg-red-500/10
      px-6
      py-3.5
      font-medium
      text-red-300
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:bg-red-500/20
      disabled:cursor-not-allowed
      disabled:opacity-50
    "
  >
    <XCircle size={19} />
    {loading ? "Working..." : "Reject"}
  </button>

  <button
    onClick={handleApprove}
    disabled={loading}
    className="
      flex
      items-center
      gap-3
      rounded-2xl
      bg-gradient-to-r
      from-cyan-500
      via-sky-500
      to-indigo-500
      px-7
      py-3.5
      font-semibold
      text-white
      shadow-[0_10px_30px_rgba(34,211,238,.30)]
      transition-all
      duration-300
      hover:-translate-y-0.5
      hover:shadow-[0_14px_40px_rgba(34,211,238,.40)]
      disabled:cursor-not-allowed
      disabled:opacity-50
    "
  >
    <CheckCircle2 size={19} />
    {loading ? "Working..." : "Approve"}
  </button>
                </>

              )}

            </div>

          </div>

        </div>

      </div>

    </div>

  );
}

interface MetricCardProps {
  icon: React.ReactNode;
  title: string;
  value: string;
  color: "cyan" | "violet";
}

function MetricCard({
  icon,
  title,
  value,
  color,
}: MetricCardProps) {

  const iconClass =
    color === "cyan"
      ? "border-cyan-400/20 bg-cyan-500/10 text-cyan-300"
      : "border-violet-400/20 bg-violet-500/10 text-violet-300";

  return (
    <div
      className="
        group
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/20
      "
    >

      <div className="flex items-center justify-between">

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${iconClass}`}
        >
          {icon}
        </div>

        <span className="text-xs uppercase tracking-[0.18em] text-slate-500">
          KPI
        </span>

      </div>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
        {title}
      </p>

      <h3 className="mt-3 text-3xl font-bold tracking-tight text-white">
        {value}
      </h3>

    </div>
  );
}