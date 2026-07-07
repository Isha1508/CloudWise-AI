import { Search } from "lucide-react";

export default function NavbarSearch() {
  return (
    <div className="relative w-full max-w-md">

      <Search
        size={18}
        className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-slate-400
        "
      />

      <input
        type="text"
        placeholder="Search resources, recommendations..."
        className="
          w-full
          rounded-2xl
          border
          border-white/10
          bg-white/5
          py-3
          pl-11
          pr-4
          text-sm
          text-white
          outline-none
          transition-all
          duration-300
          placeholder:text-slate-500
          focus:border-cyan-400/40
          focus:bg-white/10
          focus:ring-2
          focus:ring-cyan-500/20
        "
      />

    </div>
  );
}