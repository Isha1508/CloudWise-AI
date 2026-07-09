from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class IdleDiskDetector:
    """
    Detects idle or significantly underutilized storage volumes.
    """

    IDLE_DISK_THRESHOLD = 5.0

    LOW_UTILIZATION_THRESHOLD = 15.0

    MIN_RECOMMENDED_SIZE_GB = 20

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if resource.volume_size_gb <= 0:
            return None

        if resource.used_storage_gb <= 0:
            utilization = 0.0
        else:
            utilization = (
                resource.used_storage_gb
                / resource.volume_size_gb
            ) * 100

        logger.info(
            f"{resource.prometheus_instance} "
            f"Disk utilization: {utilization:.2f}%"
        )

        # -----------------------------------------------------
        # Completely idle disk
        # -----------------------------------------------------

        if utilization <= cls.IDLE_DISK_THRESHOLD:

            monthly_savings = round(
                resource.storage_monthly_cost,
                2,
            )

            yearly_savings = round(
                monthly_savings * 12,
                2,
            )

            return OptimizationResult(

                optimization_type="Idle Disk Detection",

                title="Delete Idle Disk",

                description=(
                    "Storage volume appears unused and "
                    "can be safely removed."
                ),

                recommendation="Delete Volume",

                current_cost=resource.storage_monthly_cost,

                optimized_cost=0,

                monthly_savings=monthly_savings,

                yearly_savings=yearly_savings,

                confidence=96,

                risk="Medium",

                priority="High",

                current_value=f"{resource.volume_size_gb} GB",

                recommended_value="Delete",

                metadata={

                    "volume_id": resource.volume_id,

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

        # -----------------------------------------------------
        # Underutilized disk
        # -----------------------------------------------------

        if utilization <= cls.LOW_UTILIZATION_THRESHOLD:

            recommended_size = max(
                cls.MIN_RECOMMENDED_SIZE_GB,
                int(resource.used_storage_gb * 2),
            )

            monthly_savings = round(
                resource.storage_monthly_cost
                * 0.65,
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

                optimization_type="Idle Disk Detection",

                title="Reduce Disk Size",

                description=(
                    f"Disk utilization is only "
                    f"{utilization:.2f}%."
                ),

                recommendation=f"{recommended_size} GB Volume",

                current_cost=resource.storage_monthly_cost,

                optimized_cost=optimized_cost,

                monthly_savings=monthly_savings,

                yearly_savings=yearly_savings,

                confidence=94,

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

        return None