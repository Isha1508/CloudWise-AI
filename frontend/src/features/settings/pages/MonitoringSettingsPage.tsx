import { useState } from "react";
import { RefreshCw, Save, PlugZap } from "lucide-react";
import { toast } from "sonner";

import MonitoringProviderSelector from "../components/MonitoringProviderSelector";

import {
  useMonitoringMetrics,
  useMonitoringResources,
} from "../../../hooks/useMonitoring";

import monitoringService from "@/services/monitoring.service";

export default function MonitoringSettingsPage() {
  const [provider, setProvider] =
    useState("prometheus");

  const {
    data: resources,
    isLoading: resourcesLoading,
    refetch: refetchResources,
  } = useMonitoringResources(provider);

  const {
    data: metrics,
    isLoading: metricsLoading,
    refetch: refetchMetrics,
  } = useMonitoringMetrics(provider);

  const refreshMetrics = async () => {
    try {
      await monitoringService.refresh(provider);

      await Promise.all([
        refetchResources(),
        refetchMetrics(),
      ]);

      toast.success("Metrics refreshed successfully.");
    } catch {
      toast.error("Failed to refresh metrics.");
    }
  };

  const saveProvider = async () => {
    try {
      await refetchResources();
      await refetchMetrics();

      toast.success("Monitoring provider saved.");
    } catch {
      toast.error("Unable to save provider.");
    }
  };

  const testConnection = async () => {
    try {
      await monitoringService.refresh(provider);

      toast.success("Connection successful.");
    } catch {
      toast.error("Connection failed.");
    }
  };

  return (
    <div className="space-y-8 p-8">

      <div className="flex flex-wrap justify-end gap-3">

        <button
          onClick={refreshMetrics}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-white/10
            bg-white/5
            px-5
            py-3
            text-white
            transition
            hover:bg-white/10
          "
        >
          <RefreshCw size={18} />
          Refresh Metrics
        </button>

        <button
          onClick={saveProvider}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            bg-gradient-to-r
            from-cyan-500
            via-blue-500
            to-indigo-500
            px-5
            py-3
            font-semibold
            text-white
          "
        >
          <Save size={18} />
          Save Provider
        </button>

        <button
          onClick={testConnection}
          className="
            flex
            items-center
            gap-2
            rounded-xl
            border
            border-cyan-500/20
            bg-cyan-500/10
            px-5
            py-3
            text-cyan-300
            transition
            hover:bg-cyan-500/20
          "
        >
          <PlugZap size={18} />
          Test Connection
        </button>

      </div>

      <MonitoringProviderSelector
        provider={provider}
        onChange={setProvider}
      />

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">

        <h2 className="mb-6 text-xl font-semibold text-white">
          Connected Resources
        </h2>

        {resourcesLoading ? (
          <div className="text-gray-400">
            Loading...
          </div>
        ) : (
          <pre className="overflow-auto rounded-xl bg-black/20 p-4 text-sm text-gray-300">
            {JSON.stringify(
              resources,
              null,
              2,
            )}
          </pre>
        )}

      </section>

      <section className="rounded-3xl border border-white/10 bg-white/5 p-6">

        <h2 className="mb-6 text-xl font-semibold text-white">
          Live Metrics
        </h2>

        {metricsLoading ? (
          <div className="text-gray-400">
            Loading...
          </div>
        ) : (
          <pre className="overflow-auto rounded-xl bg-black/20 p-4 text-sm text-gray-300">
            {JSON.stringify(
              metrics,
              null,
              2,
            )}
          </pre>
        )}

      </section>

    </div>
  );
}