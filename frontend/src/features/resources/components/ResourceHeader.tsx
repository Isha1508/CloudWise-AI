import { Database } from "lucide-react";

interface ResourceHeaderProps {
  totalResources: number;
}

export default function ResourceHeader({
  totalResources,
}: ResourceHeaderProps) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
      {/* Left Section */}
      <div className="space-y-5">
        <div className="flex items-center gap-5">
          <div
            className="
              relative
              flex h-16 w-16 items-center justify-center
              rounded-2xl
              border border-cyan-400/20
              bg-gradient-to-br
              from-cyan-500/20
              via-sky-500/10
              to-transparent
              shadow-[0_0_35px_rgba(34,211,238,0.18)]
              backdrop-blur-xl
            "
          >
            <div className="absolute inset-0 rounded-2xl bg-cyan-400/5 blur-xl" />

            <Database
              size={30}
              className="relative text-cyan-300"
            />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.30em] text-cyan-300">
              Infrastructure
            </p>

            <h1 className="mt-1 text-4xl font-bold tracking-tight text-white lg:text-5xl">
              Cloud Resources
            </h1>
          </div>
        </div>

        <p className="max-w-3xl text-[15px] leading-7 text-slate-400">
          Monitor infrastructure utilization, analyze resource health,
          and identify optimization opportunities across your cloud
          environments from a single unified dashboard.
        </p>
      </div>

      {/* Right Summary Card */}
      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          border border-white/10
          bg-white/5
          px-8
          py-6
          backdrop-blur-xl
          shadow-[0_12px_40px_rgba(0,0,0,0.35)]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-cyan-400/30
          hover:shadow-[0_18px_50px_rgba(34,211,238,0.18)]
        "
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-blue-500/5" />

        <div className="relative">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300">
            Active Resources
          </p>

          <h2 className="mt-3 text-5xl font-bold tracking-tight text-white">
            {totalResources}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Resources currently being monitored
          </p>
        </div>
      </div>
    </div>
  );
}