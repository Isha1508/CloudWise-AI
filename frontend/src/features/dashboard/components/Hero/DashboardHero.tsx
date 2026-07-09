import { motion } from "framer-motion";
import { useMemo } from "react";
import {
  Cpu,
  DollarSign,
  PlayCircle,
  ShieldCheck,
} from "lucide-react";

import CloudHero from "./CloudHero";
import {
  useDashboardData,
} from "../../context/DashboardContext";

import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

import monitoringService from "@/services/monitoring.service";

const formatCurrency = (value: number) => {
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)}L`;
  }

  if (value >= 1000) {
    return `₹${(value / 1000).toFixed(1)}K`;
  }

  return `₹${value.toFixed(0)}`;
};

export default function DashboardHero() {
  const { dashboard, loading, refresh } = useDashboardData();

  const navigate = useNavigate();

  const stats = useMemo(
    () => [
      {
        icon: DollarSign,
        value: loading
          ? "--"
          : formatCurrency(dashboard?.total_monthly_cost ?? 0),
        label: "Monthly Spend",
      },
      {
        icon: Cpu,
        value: loading
          ? "--"
          : String(dashboard?.total_resources ?? 0),
        label: "Resources",
      },
      {
        icon: ShieldCheck,
        value: loading
          ? "--"
          : `${dashboard?.average_optimization_score ?? 0}%`,
        label: "Optimization Score",
      },
    ],
    [dashboard, loading]
  );

  const handleOptimization = async () => {
    try {
      await monitoringService.refresh("prometheus");
      await refresh();
      toast.success("Cloud metrics refreshed successfully.");
    } catch {
      toast.error("Failed to refresh cloud metrics.");
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65 }}
      className="
        relative
        overflow-hidden
        rounded-[34px]
        border
        border-white/10
        bg-gradient-to-br
        from-[#111827]/90
        via-[#0F172A]/85
        to-[#111827]/90
        backdrop-blur-3xl
        shadow-[0_25px_80px_rgba(0,0,0,.45)]
        px-10
        py-6
      "
    >
      <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-cyan-500/12 blur-[170px]" />

      <div className="absolute right-[-120px] top-[-60px] h-[360px] w-[360px] rounded-full bg-indigo-500/12 blur-[150px]" />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,.05),transparent_45%)]" />

      <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.25fr_0.95fr]">
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="
              inline-flex
              items-center
              rounded-full
              border
              border-cyan-400/20
              bg-cyan-500/10
              px-4
              py-1.5
              text-xs
              font-semibold
              uppercase
              tracking-[0.28em]
              text-cyan-300
            "
          >
            AI Cloud Optimization Platform
          </motion.span>

          <motion.h1
  initial={{ opacity: 0, y: 18 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.15 }}
  className="
    mt-4
    text-[52px]
    font-bold
    leading-[1.05]
    tracking-tight
    text-white
  "
>
  {loading ? (
    "Analyzing Cloud Infrastructure..."
  ) : (dashboard?.total_recommendations ?? 0) > 0 ? (
    <>
      {dashboard?.total_recommendations} AI Optimization
      <br />
      <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
        Recommendation{dashboard?.total_recommendations === 1 ? "" : "s"} Ready
      </span>
    </>
  ) : (
    <>
      Cloud Infrastructure
      <br />
      <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
        Running Optimally
      </span>
    </>
  )}
</motion.h1>

          <p
          className="
            mt-5
            max-w-xl
            text-[17px]
            leading-7
            text-slate-400
          "
        >
          {loading
            ? "Collecting cloud metrics..."
            : `CloudWise AI identified ${
                dashboard?.total_recommendations ?? 0
              } optimization recommendation${
                (dashboard?.total_recommendations ?? 0) === 1 ? "" : "s"
              }, with an estimated monthly savings of ${formatCurrency(
                dashboard?.estimated_monthly_savings ?? 0
              )}.`}
        </p>

          <div className="mt-6 flex flex-wrap gap-4">
  <motion.button
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.98 }}
    onClick={() => navigate("/executive-summary")}
    className="
      group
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
      shadow-[0_15px_40px_rgba(56,189,248,.35)]
    "
  >
    View Report
  </motion.button>

  <motion.button
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.98 }}
    onClick={handleOptimization}
    className="
      flex
      items-center
      gap-3
      rounded-2xl
      border
      border-white/10
      bg-white/5
      px-8
      py-4
      font-semibold
      text-white
      backdrop-blur-xl
      hover:bg-white/10
    "
  >
    <PlayCircle size={18} />
    Run Optimization
  </motion.button>
</div>

          <div className="mt-6 flex gap-8">
                        {stats.map((item) => (
              <div
                key={item.label}
                className="flex items-center gap-3"
              >
                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/5
                    ring-1
                    ring-white/10
                  "
                >
                  <item.icon
                    size={18}
                    className="text-cyan-300"
                  />
                </div>

                <div>
                  <div className="text-lg font-semibold text-white">
                    {item.value}
                  </div>

                  <div className="text-xs uppercase tracking-wider text-slate-500">
                    {item.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-center">
          <CloudHero />
        </div>
      </div>
    </motion.section>
  );
}