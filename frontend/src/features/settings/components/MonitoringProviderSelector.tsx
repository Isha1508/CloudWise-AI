import { Server } from "lucide-react";

import { useMonitoringProviders } from "../../../hooks/useMonitoring";

interface Props {
  provider: string;
  onChange: (provider: string) => void;
}

export default function MonitoringProviderSelector({
  provider,
  onChange,
}: Props) {
  const {
    data,
    isLoading,
  } = useMonitoringProviders();

  if (isLoading) {
    return (
      <div className="animate-pulse rounded-2xl bg-white/5 p-5">
        Loading providers...
      </div>
    );
  }

  return (
    <section
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
      "
    >
      <div className="mb-5 flex items-center gap-3">
        <Server
          size={22}
          className="text-indigo-400"
        />

        <h2 className="text-xl font-semibold text-white">
          Monitoring Provider
        </h2>
      </div>

      <select
        value={provider}
        onChange={(e) =>
          onChange(e.target.value)
        }
        className="
          w-full
          rounded-xl
          border
          border-white/10
          bg-slate-900
          px-4
          py-3
          text-white
          outline-none
          transition
          focus:border-indigo-500
        "
      >
        {data?.map((item) => (
          <option
            key={item.id}
            value={item.id}
          >
            {item.name}
          </option>
        ))}
      </select>
    </section>
  );
}