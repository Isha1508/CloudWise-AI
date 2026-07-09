from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class StorageCleanupOptimizer:
    """
    Detects oversized cloud storage volumes and recommends
    downsizing them.
    """

    MIN_UTILIZATION_PERCENT = 30

    MIN_VOLUME_SIZE_GB = 20

    STORAGE_REDUCTION_FACTOR = 0.50

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if resource.volume_size_gb <= 0:
            return None

        if resource.used_storage_gb <= 0:
            return None

        utilization = (
            resource.used_storage_gb
            / resource.volume_size_gb
        ) * 100

        logger.info(
            f"{resource.prometheus_instance} "
            f"Storage Utilization: {utilization:.2f}%"
        )

        if utilization >= cls.MIN_UTILIZATION_PERCENT:
            return None

        recommended_size = max(
            cls.MIN_VOLUME_SIZE_GB,
            int(resource.used_storage_gb * 2),
        )

        monthly_savings = round(
            resource.storage_monthly_cost
            * cls.STORAGE_REDUCTION_FACTOR,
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

        logger.info(
            f"Storage cleanup recommendation generated for "
            f"{resource.prometheus_instance}"
        )

        return OptimizationResult(

            optimization_type="Storage Cleanup",

            title="Downsize Attached Volume",

            description=(
                f"Volume utilization is only "
                f"{utilization:.2f}%."
            ),

            recommendation=f"{recommended_size} GB Volume",

            current_cost=resource.storage_monthly_cost,

            optimized_cost=optimized_cost,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=95,

            risk="Low",

            priority="Medium",

            current_value=f"{resource.volume_size_gb} GB",

            recommended_value=f"{recommended_size} GB",

            metadata={
                "volume_id": resource.volume_id,
                "current_size_gb": resource.volume_size_gb,
                "recommended_size_gb": recommended_size,
                "utilization_percent": round(
                    utilization,
                    2,
                ),
                "used_storage_gb": round(
                    resource.used_storage_gb,
                    2,
                ),
            },
        )