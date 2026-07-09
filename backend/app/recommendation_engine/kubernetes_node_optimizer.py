from app.models.resource import Resource

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger


class KubernetesNodeOptimizer:
    """
    Detects underutilized Kubernetes worker nodes and
    recommends node consolidation.

    Future integrations:
    - Cluster Autoscaler
    - Karpenter
    - GKE Autopilot
    - AKS Node Auto Provisioning
    """

    CPU_THRESHOLD = 25.0

    MEMORY_THRESHOLD = 30.0

    MIN_CONTAINERS = 3

    SAVINGS_PERCENT = 35

    @classmethod
    def analyze(
        cls,
        resource: Resource,
    ) -> OptimizationResult | None:

        if not resource.kubernetes_node:
            return None

        if resource.container_count < cls.MIN_CONTAINERS:
            return None

        if (
            resource.cpu_percent >= cls.CPU_THRESHOLD
            or resource.ram_percent >= cls.MEMORY_THRESHOLD
        ):
            return None

        logger.info(
            f"Kubernetes node optimization candidate: "
            f"{resource.prometheus_instance}"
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

        average_utilization = round(
            (
                resource.cpu_percent
                + resource.ram_percent
            ) / 2,
            2,
        )

        return OptimizationResult(

            optimization_type="Kubernetes Node Optimization",

            title="Consolidate Kubernetes Worker Node",

            description=(
                "Node utilization is consistently low. "
                "Pods can be rescheduled onto fewer nodes "
                "to reduce infrastructure cost."
            ),

            recommendation="Consolidate Node",

            current_cost=resource.monthly_cost,

            optimized_cost=optimized_cost,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=95,

            risk="Medium",

            priority="High",

            current_value=resource.instance_type,

            recommended_value="Consolidated Node",

            metadata={

                "provider": resource.provider,

                "node": resource.prometheus_instance,

                "instance_type": resource.instance_type,

                "container_count": resource.container_count,

                "cpu_utilization_percent": round(
                    resource.cpu_percent,
                    2,
                ),

                "memory_utilization_percent": round(
                    resource.ram_percent,
                    2,
                ),

                "average_utilization_percent": (
                    average_utilization
                ),

                "estimated_savings_percent": (
                    cls.SAVINGS_PERCENT
                ),

            },

        )