from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class LoadBalancerOptimizer:
    """
    Detects idle load balancers that can be removed.

    Future integrations:
    - AWS ALB / NLB
    - Azure Load Balancer
    - Google Cloud Load Balancer
    """

    MIN_NETWORK_TRAFFIC = 1024.0  # ~1 KB/sec

    MONTHLY_COST = 500.0

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if not resource.load_balancer_attached:
            return None

        if (
            resource.network_bytes_per_second
            > cls.MIN_NETWORK_TRAFFIC
        ):
            return None

        logger.info(
            f"Idle load balancer detected for "
            f"{resource.prometheus_instance}"
        )

        monthly_savings = round(
            cls.MONTHLY_COST,
            2,
        )

        yearly_savings = round(
            monthly_savings * 12,
            2,
        )

        return OptimizationResult(

            optimization_type="Load Balancer Cleanup",

            title="Remove Idle Load Balancer",

            description=(
                "The attached load balancer has "
                "received almost no traffic and "
                "appears to be unused."
            ),

            recommendation="Delete Load Balancer",

            current_cost=cls.MONTHLY_COST,

            optimized_cost=0,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=97,

            risk="Low",

            priority="Medium",

            current_value="Attached",

            recommended_value="Removed",

            metadata={

                "provider": resource.provider,

                "resource": resource.prometheus_instance,

                "traffic_bytes_per_second": round(
                    resource.network_bytes_per_second,
                    2,
                ),

                "threshold": cls.MIN_NETWORK_TRAFFIC,

            },

        )