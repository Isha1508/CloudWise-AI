from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class SnapshotCleanupOptimizer:
    """
    Detects stale snapshots that can be safely removed.

    Future integrations:
    - AWS EBS Snapshots
    - Azure Managed Disk Snapshots
    - GCP Persistent Disk Snapshots
    """

    MIN_SNAPSHOTS = 3

    SNAPSHOT_REDUCTION_TARGET = 2

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if resource.snapshot_count < cls.MIN_SNAPSHOTS:
            return None

        removable_snapshots = (
            resource.snapshot_count
            - cls.SNAPSHOT_REDUCTION_TARGET
        )

        if removable_snapshots <= 0:
            return None

        if resource.snapshot_storage_gb <= 0:
            return None

        logger.info(
            f"Snapshot cleanup candidate: "
            f"{resource.prometheus_instance}"
        )

        average_snapshot_size = (
            resource.snapshot_storage_gb
            / resource.snapshot_count
        )

        reclaimable_storage = round(
            removable_snapshots
            * average_snapshot_size,
            2,
        )

        reclaim_ratio = (
            reclaimable_storage
            / resource.snapshot_storage_gb
        )

        monthly_savings = round(
            resource.storage_monthly_cost
            * reclaim_ratio,
            2,
        )

        yearly_savings = round(
            monthly_savings * 12,
            2,
        )

        optimized_cost = round(
            resource.storage_monthly_cost
            - monthly_savings,
            2,
        )

        return OptimizationResult(

            optimization_type="Snapshot Cleanup",

            title="Delete Stale Snapshots",

            description=(
                f"{removable_snapshots} snapshot(s) exceed "
                "the configured retention policy."
            ),

            recommendation="Delete Old Snapshots",

            current_cost=resource.storage_monthly_cost,

            optimized_cost=optimized_cost,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=96,

            risk="Low",

            priority="Medium",

            current_value=(
                f"{resource.snapshot_count} snapshots"
            ),

            recommended_value=(
                f"{cls.SNAPSHOT_REDUCTION_TARGET} snapshots"
            ),

            metadata={

                "provider": resource.provider,

                "volume_id": resource.volume_id,

                "snapshot_count": resource.snapshot_count,

                "recommended_snapshot_count": (
                    cls.SNAPSHOT_REDUCTION_TARGET
                ),

                "reclaimable_storage_gb": (
                    reclaimable_storage
                ),

                "snapshot_storage_gb": round(
                    resource.snapshot_storage_gb,
                    2,
                ),

            },

        )