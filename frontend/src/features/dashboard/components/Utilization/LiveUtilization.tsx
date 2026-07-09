import {
  Activity,
} from "lucide-react";

import NetworkCanvas from "./NetworkCanvas";
import MetricsPanel from "./MetricsPanel";

import { useTerrainData } from "./useTerrainData";

export default function LiveUtilization() {
  const { metrics, history } =
    useTerrainData();

  return (
    <section
      className="
      min-h-[780px]
      rounded-[32px]
      border
      border-white/10
      bg-gradient-to-br
      from-[#07111F]
      via-[#0B1325]
      to-[#111827]
      shadow-[0_20px_80px_rgba(0,0,0,.45)]
      overflow-hidden
      "
    >
      {/* Header */}

      <div
        className="
        flex
        items-center
        justify-between
        border-b
        border-white/5
        px-8
        py-6
      "
      >
        <div>
          <div
            className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-cyan-400
          "
          >
            CloudWise AI
          </div>

          <h2
            className="
            mt-2
            text-3xl
            font-semibold
            text-white
          "
          >
            Live Infrastructure
          </h2>

          <p
            className="
            mt-2
            text-slate-400
          "
          >
            Real-time cloud topology and AI utilization analysis
          </p>
        </div>

        <div
          className="
          flex
          items-center
          gap-3
          rounded-full
          border
          border-emerald-500/20
          bg-emerald-500/10
          px-5
          py-3
        "
        >
          <Activity
            size={18}
            className="
            text-emerald-400
          "
          />

          <span
            className="
            text-sm
            font-medium
            text-emerald-300
          "
          >
            LIVE
          </span>
        </div>
      </div>

      {/* Body */}

      <div className=" grid items-start gap-4 xl:grid-cols-[2.4fr_0.8fr]">

        <NetworkCanvas metrics={metrics}/>
        <MetricsPanel metrics={metrics} history={history}/>

      </div>
</section>
  );
}