import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Download, Sparkles } from "lucide-react";
import { toast } from "sonner";

import { useCostAudit } from "../hooks/useCostAudit";

import type { AuditPreset } from "../services/costAudit.service";

import AuditKPIGrid from "../features/cost-audit/components/AuditKPIGrid";
import CostTrendChart from "../features/cost-audit/components/CostTrendChart";
import CustomDateRangePicker from "../features/cost-audit/components/CustomDateRangePicker";
import DateRangeSelector from "../features/cost-audit/components/DateRangeSelector";
import ExecutiveSummaryCard from "../features/cost-audit/components/ExecutiveSummaryCard";
import OptimizationOpportunitiesTable from "../features/cost-audit/components/OptimizationOpportunitiesTable";
import ResourceBreakdownTable from "../features/cost-audit/components/ResourceBreakdownTable";

export default function CostAuditPage() {
  const [preset, setPreset] =
    useState<AuditPreset>("30d");

  const [startDate, setStartDate] =
    useState("");

  const [endDate, setEndDate] =
    useState("");

  const [query, setQuery] = useState({
    preset: "30d" as AuditPreset,
    startDate: "",
    endDate: "",
  });
  const navigate = useNavigate();
  const {
    data,
    isLoading,
    isError,
    refetch,
  } = useCostAudit(query);

  const applyCustomAudit = () => {
    setQuery({
      preset: "custom",
      startDate,
      endDate,
    });
  };

  const changePreset = (
    value: AuditPreset,
  ) => {
    setPreset(value);

    if (value !== "custom") {
      setQuery({
        preset: value,
        startDate: "",
        endDate: "",
      });
    }
  };

  const exportAudit = () => {
  const blob = new Blob(
    [JSON.stringify(data, null, 2)],
    {
      type: "application/json",
    }
  );

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "cloudwise-cost-audit.json";

  a.click();

  URL.revokeObjectURL(url);

  toast.success("Audit exported.");
};

const generateAudit = async () => {
  await refetch();

  toast.success("Audit generated.");
};

  if (isLoading) {
    return (
      <div className="grid gap-6 p-8 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="h-36 animate-pulse rounded-3xl bg-white/5"
          />
        ))}
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <button
          onClick={() => refetch()}
          className="rounded-xl bg-indigo-600 px-6 py-3 text-white"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 p-8">

      <div className="flex flex-wrap items-center justify-between gap-6">

  <div>

    <h1 className="text-4xl font-bold text-white">
      Cost Audit
    </h1>

    <p className="mt-2 text-gray-400">
      Historical cloud cost analysis
    </p>

  </div>

  <div className="flex flex-wrap items-center gap-3">

    <button
      onClick={() => navigate("/recommendations")}
      className="
        rounded-xl
        border
        border-white/10
        bg-white/5
        px-5
        py-3
        text-white
        transition
        hover:bg-white/10
      "
    >
      View Opportunities
    </button>

    <button
      onClick={generateAudit}
      className="
        flex
        items-center
        gap-2
        rounded-xl
        bg-gradient-to-r
        from-cyan-500
        via-blue-500
        to-indigo-500
        px-5
        py-3
        font-semibold
        text-white
      "
    >
      <Sparkles size={18} />
      Generate Audit
    </button>

    <button
      onClick={exportAudit}
      className="
        flex
        items-center
        gap-2
        rounded-xl
        border
        border-cyan-500/20
        bg-cyan-500/10
        px-5
        py-3
        text-cyan-300
      "
    >
      <Download size={18} />
      Export Report
    </button>

    <DateRangeSelector
      preset={preset}
      onPresetChange={changePreset}
    />

  </div>

</div>

      <CustomDateRangePicker
        visible={preset === "custom"}
        startDate={startDate}
        endDate={endDate}
        onStartDateChange={setStartDate}
        onEndDateChange={setEndDate}
        onApply={applyCustomAudit}
      />

      <AuditKPIGrid
        summary={data.summary}
      />

      <CostTrendChart
        data={data.trend}
      />

      <ResourceBreakdownTable
        resources={data.resource_breakdown}
      />

      <OptimizationOpportunitiesTable
        opportunities={
          data.optimization_opportunities
        }
      />

      <ExecutiveSummaryCard
        summary={data.executive_summary}
      />

    </div>
  );
}