from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class OrphanedVolumeDetector:
    """
    Detects unattached cloud storage volumes.
    """

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if not resource.volume_id:
            return None

        if resource.attached:
            return None

        logger.info(
            f"Orphaned volume detected: "
            f"{resource.volume_id}"
        )

        monthly_savings = round(
            resource.storage_monthly_cost,
            2,
        )

        yearly_savings = round(
            monthly_savings * 12,
            2,
        )

        return OptimizationResult(

            optimization_type="Orphaned Volume",

            title="Delete Unattached Volume",

            description=(
                "The storage volume is not attached "
                "to any compute resource."
            ),

            recommendation="Delete Volume",

            current_cost=resource.storage_monthly_cost,

            optimized_cost=0,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=99,

            risk="Low",

            priority="High",

            current_value=f"{resource.volume_size_gb} GB",

            recommended_value="Delete",

            metadata={

                "volume_id": resource.volume_id,

                "volume_size_gb": resource.volume_size_gb,

                "attached": resource.attached,

            },

        )