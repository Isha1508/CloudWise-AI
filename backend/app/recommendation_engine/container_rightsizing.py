from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class ContainerRightsizingOptimizer:
    """
    Detects Kubernetes containers that are over-provisioned
    and recommends reducing CPU and memory requests.

    Future integrations:
    - kube-state-metrics
    - Kubernetes Metrics Server
    - Prometheus container metrics
    """

    CPU_THRESHOLD = 20.0

    MEMORY_THRESHOLD = 25.0

    CPU_REDUCTION_FACTOR = 0.50

    MEMORY_REDUCTION_FACTOR = 0.50

    SAVINGS_PERCENT = 20

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if not resource.kubernetes_node:
            return None

        if resource.container_count <= 0:
            return None

        if (
            resource.cpu_percent >= cls.CPU_THRESHOLD
            or resource.ram_percent >= cls.MEMORY_THRESHOLD
        ):
            return None

        logger.info(
            f"Container rightsizing candidate: "
            f"{resource.prometheus_instance}"
        )

        recommended_cpu = round(
            resource.vcpu
            * cls.CPU_REDUCTION_FACTOR,
            2,
        )

        recommended_memory = round(
            resource.ram_gb
            * cls.MEMORY_REDUCTION_FACTOR,
            2,
        )

        monthly_savings = round(
            resource.monthly_cost
            * cls.SAVINGS_PERCENT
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

        return OptimizationResult(

            optimization_type="Container Rightsizing",

            title="Reduce Container Requests",

            description=(
                "Container CPU and memory requests "
                "are significantly higher than "
                "observed utilization."
            ),

            recommendation="Reduce Container Resources",

            current_cost=resource.monthly_cost,

            optimized_cost=optimized_cost,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=94,

            risk="Low",

            priority="Medium",

            current_value=(
                f"{resource.vcpu} vCPU / "
                f"{resource.ram_gb} GB"
            ),

            recommended_value=(
                f"{recommended_cpu} vCPU / "
                f"{recommended_memory} GB"
            ),

            metadata={

                "provider": resource.provider,

                "node": resource.prometheus_instance,

                "container_count": resource.container_count,

                "current_cpu": resource.vcpu,

                "recommended_cpu": recommended_cpu,

                "current_memory": resource.ram_gb,

                "recommended_memory": recommended_memory,

                "cpu_utilization_percent": round(
                    resource.cpu_percent,
                    2,
                ),

                "memory_utilization_percent": round(
                    resource.ram_percent,
                    2,
                ),

            },

        )