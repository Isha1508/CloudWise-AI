import { Search, Sparkles } from "lucide-react";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function ResourceFilters({
  search,
  onSearchChange,
}: Props) {
  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        shadow-[0_12px_40px_rgba(0,0,0,0.28)]
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-blue-500/5" />

      <div className="relative flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between">
        {/* Left */}
        <div>
          <div className="flex items-center gap-2">
            <Sparkles
              size={18}
              className="text-cyan-300"
            />

            <span className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-300">
              Resource Explorer
            </span>
          </div>

          <h3 className="mt-2 text-2xl font-semibold text-white">
            Search Infrastructure
          </h3>

          <p className="mt-1 text-sm text-slate-400">
            Quickly locate resources by provider or instance type.
          </p>
        </div>

        {/* Search */}
        <div className="w-full max-w-xl">
          <div className="group relative">
            <Search
              size={20}
              className="
                absolute
                left-5
                top-1/2
                -translate-y-1/2
                text-slate-500
                transition-colors
                duration-300
                group-focus-within:text-cyan-300
              "
            />

            <input
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by provider, instance type, or cloud platform..."
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-[#111827]/70
                py-4
                pl-14
                pr-5
                text-white
                placeholder:text-slate-500
                backdrop-blur-md
                outline-none
                transition-all
                duration-300
                focus:border-cyan-400/50
                focus:bg-[#162033]
                focus:shadow-[0_0_25px_rgba(34,211,238,0.15)]
              "
            />
          </div>
        </div>
      </div>
    </div>
  );
}