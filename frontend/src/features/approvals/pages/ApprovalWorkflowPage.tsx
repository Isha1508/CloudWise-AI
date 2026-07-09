import { motion } from "framer-motion";

import ApprovalHeader from "../components/ApprovalHeader";
import ApprovalStats from "../components/ApprovalStats";
import ApprovalList from "../components/ApprovalList";
import { useApprovals } from "../hooks/useApprovals";
import PageSkeleton from "@/components/common/PageSkeleton";

export default function ApprovalWorkflowPage() {
  const {
    recommendations,
    loading,
    error,
    refresh,
    approved,
    rejected,
    pending,
  } = useApprovals();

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
      <ApprovalHeader
        total={pending}
      />

      <ApprovalStats
        approved={approved}
        rejected={rejected}
        pending={pending}
      />

      <ApprovalList
    recommendations={recommendations}
    onRefresh={refresh}
      />
    </motion.div>
  );
}