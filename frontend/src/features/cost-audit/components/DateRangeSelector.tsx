import { Calendar } from "lucide-react";

import type { AuditPreset } from "../../../services/costAudit.service";

interface Props {
  preset: AuditPreset;
  onPresetChange: (preset: AuditPreset) => void;
}

const presets: AuditPreset[] = [
  "7d",
  "30d",
  "60d",
  "90d",
  "custom",
];

export default function DateRangeSelector({
  preset,
  onPresetChange,
}: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {presets.map((item) => (
        <button
          key={item}
          onClick={() => onPresetChange(item)}
          className={`
            flex
            items-center
            gap-2
            rounded-xl
            border
            px-5
            py-2.5
            text-sm
            font-semibold
            transition-all
            ${
              preset === item
                ? "border-indigo-500 bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                : "border-white/10 bg-white/5 text-gray-300 hover:border-indigo-500 hover:bg-white/10"
            }
          `}
        >
          {item === "custom" && (
            <Calendar size={16} />
          )}

          {item === "custom"
            ? "Custom"
            : item.toUpperCase()}
        </button>
      ))}
    </div>
  );
}