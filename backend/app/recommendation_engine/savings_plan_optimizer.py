from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class SavingsPlanOptimizer:
    """
    Detects workloads suitable for Compute Savings Plans.

    Supports future integration with:

    - AWS Compute Savings Plans
    - Azure Savings Plans
    - Google Cloud Committed Use Discounts
    """

    DISCOUNT_PERCENT = 30

    MIN_CPU_UTILIZATION = 25.0

    MIN_RAM_UTILIZATION = 30.0

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if (
            resource.cpu_percent < cls.MIN_CPU_UTILIZATION
            or resource.ram_percent < cls.MIN_RAM_UTILIZATION
        ):
            return None

        logger.info(
            f"Savings Plan candidate: "
            f"{resource.prometheus_instance}"
        )

        monthly_savings = round(
            resource.monthly_cost
            * cls.DISCOUNT_PERCENT
            / 100,
            2,
        )

        yearly_savings = round(
            monthly_savings * 12,
            2,
        )

        optimized_cost = round(
            resource.monthly_cost
            - monthly_savings,
            2,
        )

        utilization = round(
            (
                resource.cpu_percent
                + resource.ram_percent
            ) / 2,
            2,
        )

        return OptimizationResult(

            optimization_type="Savings Plan",

            title="Purchase Compute Savings Plan",

            description=(
                "Historical utilization indicates "
                "a predictable long-running workload "
                "that can benefit from a Compute Savings Plan."
            ),

            recommendation="Compute Savings Plan",

            current_cost=resource.monthly_cost,

            optimized_cost=optimized_cost,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=94,

            risk="Low",

            priority="Medium",

            current_value=resource.instance_type,

            recommended_value="Savings Plan",

            metadata={

                "provider": resource.provider,

                "instance_type": resource.instance_type,

                "average_cpu_percent": round(
                    resource.cpu_percent,
                    2,
                ),

                "average_ram_percent": round(
                    resource.ram_percent,
                    2,
                ),

                "average_utilization": utilization,

                "discount_percent": cls.DISCOUNT_PERCENT,

            },

        )