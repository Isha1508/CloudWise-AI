import AIHealthCard from "./AIHealthCard";
import ServiceGrid from "./ServiceGrid";

import type { NetworkCanvasProps } from "./types";

export default function NetworkCanvas({
  metrics,
}: NetworkCanvasProps) {
  return (
    <div
      className="h-full rounded-[30px] border border-white/10
      bg-gradient-to-br
      from-[#07111F]
      via-[#0B1325]
      to-[#111827]
      p-4
      flex
      flex-col
    ">
      <AIHealthCard
        confidence={metrics.aiConfidence}
      />
      <div className="mt-5">

      
      <ServiceGrid
        metrics={{
          cpu: metrics.cpu,
          memory: metrics.memory,
          network: metrics.network,
          disk: metrics.disk,
          aiConfidence:
            metrics.aiConfidence,
        }}
      />
      </div>
    </div>
  );
}