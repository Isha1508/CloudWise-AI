from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class ReservedInstanceOptimizer:
    """
    Detects workloads that are suitable for Reserved Instance
    purchasing based on sustained utilization.
    """

    RESERVED_INSTANCE_DISCOUNT = 0.40

    MIN_CPU_UTILIZATION = 15.0

    MIN_RAM_UTILIZATION = 20.0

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
            f"Reserved Instance candidate: "
            f"{resource.prometheus_instance}"
        )

        monthly_savings = round(
            resource.monthly_cost
            * cls.RESERVED_INSTANCE_DISCOUNT,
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
            )
            / 2,
            2,
        )

        return OptimizationResult(

            optimization_type="Reserved Instance",

            title="Purchase Reserved Instance",

            description=(
                "Historical utilization indicates "
                "a long-running stable workload."
            ),

            recommendation=resource.instance_type,

            current_cost=resource.monthly_cost,

            optimized_cost=optimized_cost,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=95,

            risk="Low",

            priority="High",

            current_value=resource.instance_type,

            recommended_value=(
                f"{resource.instance_type} "
                "(Reserved)"
            ),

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

                "discount_percent": int(
                    cls.RESERVED_INSTANCE_DISCOUNT * 100
                ),

            },

        )