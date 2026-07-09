import { motion } from "framer-motion";

import ResourceHeader from "../components/ResourceHeader";
import ResourceStats from "../components/ResourceStats";
import ResourceFilters from "../components/ResourceFilters";
import ResourceTable from "../components/ResourceTable";
import PageSkeleton from "@/components/common/PageSkeleton";
import { useResources } from "../hooks/useResources";

export default function ResourcesPage() {
  const {
    resources,
    loading,
    error,

    search,
    setSearch,

    totalResources,
    totalMonthlyCost,
    averageCpu,
    averageRam,
  } = useResources();

  if (loading) {
  return <PageSkeleton />;
}
  if (error) {
    return (
      <div className="flex h-[60vh] items-center justify-center">
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6">
          <p className="font-medium text-red-400">
            {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.4,
      }}
      className="space-y-8"
    >
      <ResourceHeader
        totalResources={totalResources}
      />

      <ResourceStats
        totalResources={totalResources}
        totalMonthlyCost={totalMonthlyCost}
        averageCpu={averageCpu}
        averageRam={averageRam}
      />

      <ResourceFilters
        search={search}
        onSearchChange={setSearch}
      />

      <ResourceTable
        resources={resources}
      />
    </motion.div>
  );
}