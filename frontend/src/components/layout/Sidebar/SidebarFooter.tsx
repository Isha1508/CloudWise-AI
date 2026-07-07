import { ShieldCheck } from "lucide-react";

export default function SidebarFooter() {
  return (
    <div className="border-t border-white/10 px-6 py-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500">
            CloudWise AI
          </p>

          <p className="mt-1 text-sm font-medium text-slate-300">
            Version 1.0.0
          </p>
        </div>

        <ShieldCheck
          size={18}
          className="text-emerald-400"
        />
      </div>
    </div>
  );
}