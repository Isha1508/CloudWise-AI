import { Search } from "lucide-react";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
}

export default function RecommendationFilters({
  search,
  onSearchChange,
}: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827] p-5">
      <div className="relative max-w-md">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search recommendations..."
          className="
            w-full
            rounded-2xl
            border
            border-white/10
            bg-[#1A2235]
            py-3
            pl-11
            pr-4
            text-white
            outline-none
            transition
            focus:border-cyan-500
          "
        />

      </div>
    </div>
  );
}