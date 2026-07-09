import type { ReactNode } from "react";

interface Props {
  title: string;
  value: string | number;
  icon: ReactNode;
  valueColor?: string;
  subtitle?: string;
}

export default function StatCard({
  title,
  value,
  icon,
  valueColor = "text-white",
  subtitle,
}: Props) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-[#111827]
        p-6
        shadow-sm
      "
    >
      <div className="flex items-center justify-between">

        <p className="text-sm text-slate-400">
          {title}
        </p>

        <div className="text-cyan-400">
          {icon}
        </div>

      </div>

      <h2
        className={`mt-5 text-3xl font-bold ${valueColor}`}
      >
        {value}
      </h2>

      {subtitle && (
        <p className="mt-2 text-sm text-slate-500">
          {subtitle}
        </p>
      )}
    </div>
  );
}