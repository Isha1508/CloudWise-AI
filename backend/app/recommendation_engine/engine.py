from app.models.resource import Resource

from app.pricing.pricing_factory import PricingFactory

from app.recommendation_engine.usage_calculator import UsageCalculator
from app.recommendation_engine.buffer_calculator import BufferCalculator
from app.recommendation_engine.savings_calculator import SavingsCalculator
from app.recommendation_engine.confidence_calculator import (
    ConfidenceCalculator,
)
from app.recommendation_engine.risk_calculator import (
    RiskCalculator,
)
from app.recommendation_engine.recommendation_response_builder import (
    RecommendationResponseBuilder,
)

# ---------------------------------------------------------
# Phase 2.3 Optimizers
# ---------------------------------------------------------

from app.recommendation_engine.storage_cleanup import (
    StorageCleanupOptimizer,
)

from app.recommendation_engine.idle_disk_detector import (
    IdleDiskDetector,
)

from app.recommendation_engine.orphaned_volume_detector import (
    OrphanedVolumeDetector,
)

from app.recommendation_engine.reserved_instance_optimizer import (
    ReservedInstanceOptimizer,
)

from app.recommendation_engine.savings_plan_optimizer import (
    SavingsPlanOptimizer,
)

from app.recommendation_engine.load_balancer_optimizer import (
    LoadBalancerOptimizer,
)

from app.recommendation_engine.snapshot_cleanup import (
    SnapshotCleanupOptimizer,
)

from app.recommendation_engine.container_rightsizing import (
    ContainerRightsizingOptimizer,
)

from app.recommendation_engine.kubernetes_node_optimizer import (
    KubernetesNodeOptimizer,
)

from app.recommendation_engine.base_optimizer import (
    OptimizationResult,
)

from app.config.logging_config import logger

from app.exceptions.recommendation_exceptions import (
    NoSuitableInstanceException,
)


class RecommendationEngine:

    def __init__(self):

        # -------------------------------------------------
        # Enterprise Optimization Registry
        # Execution order matters.
        # High-impact storage optimizations are evaluated
        # before pricing optimizations.
        # -------------------------------------------------

        self.optimizers = [

            StorageCleanupOptimizer,

            IdleDiskDetector,

            OrphanedVolumeDetector,

            SnapshotCleanupOptimizer,

            LoadBalancerOptimizer,

            ReservedInstanceOptimizer,

            SavingsPlanOptimizer,

            ContainerRightsizingOptimizer,

            KubernetesNodeOptimizer,

        ]

    # =====================================================
    # VM RIGHTSIZING
    # =====================================================

    def _vm_rightsizing(
        self,
        resource: Resource,
        policy_name: str,
    ) -> OptimizationResult:

        actual_cpu, actual_ram = UsageCalculator.calculate(
            resource
        )

        logger.info(
            f"Actual Usage -> "
            f"CPU: {actual_cpu:.2f} "
            f"RAM: {actual_ram:.2f}"
        )

        required_cpu, required_ram = BufferCalculator.apply(
            actual_cpu,
            actual_ram,
            policy_name,
        )

        logger.info(
            f"Buffered Requirement -> "
            f"CPU: {required_cpu:.2f} "
            f"RAM: {required_ram:.2f}"
        )

        pricing_service = (
            PricingFactory.get_pricing_service(
                resource.provider
            )
        )

        recommendation = (
            pricing_service.get_best_instance(
                required_cpu,
                required_ram,
            )
        )

        if recommendation is None:

            raise NoSuitableInstanceException(
                "No suitable instance found "
                "for the current workload."
            )

        monthly, yearly = (
            SavingsCalculator.calculate(
                resource.monthly_cost,
                recommendation["monthly_cost"],
            )
        )

        confidence = (
            ConfidenceCalculator.calculate()
        )

        risk = RiskCalculator.calculate()

        return OptimizationResult(

            optimization_type="VM Rightsizing",

            title="Rightsize Virtual Machine",

            description=(
                "Resource utilization indicates "
                "that a smaller instance can safely "
                "support the workload."
            ),

            recommendation=recommendation["instance"],

            current_cost=resource.monthly_cost,

            optimized_cost=recommendation[
                "monthly_cost"
            ],

            monthly_savings=monthly,

            yearly_savings=yearly,

            confidence=confidence,

            risk=risk,

            priority="Medium",

            current_value=resource.instance_type,

            recommended_value=recommendation[
                "instance"
            ],

            metadata={

                "actual_cpu": round(
                    actual_cpu,
                    2,
                ),

                "actual_ram": round(
                    actual_ram,
                    2,
                ),

                "required_cpu": round(
                    required_cpu,
                    2,
                ),

                "required_ram": round(
                    required_ram,
                    2,
                ),

                "policy": policy_name,

            },

        )
        # =====================================================
    # ENTERPRISE OPTIMIZER EXECUTION
    # =====================================================

    def _collect_optimizer_results(
        self,
        resource: Resource,
    ) -> list[OptimizationResult]:

        recommendations: list[
            OptimizationResult
        ] = []

        for optimizer in self.optimizers:

            try:

                result = optimizer.analyze(
                    resource
                )

                if result is not None:

                    recommendations.append(
                        result
                    )

                    logger.info(
                        f"{result.optimization_type} "
                        f"generated for "
                        f"{resource.prometheus_instance}"
                    )

            except Exception as exc:

                logger.exception(
                    f"{optimizer.__name__} failed "
                    f"for {resource.prometheus_instance}: "
                    f"{exc}"
                )

        return recommendations

    # =====================================================
    # RECOMMENDATION RANKING
    # =====================================================

    @staticmethod
    def _priority_score(
        priority: str,
    ) -> int:

        priorities = {

            "Critical": 4,

            "High": 3,

            "Medium": 2,

            "Low": 1,

        }

        return priorities.get(
            priority,
            0,
        )

    def _rank_recommendations(
        self,
        recommendations: list[
            OptimizationResult
        ],
    ) -> list[OptimizationResult]:

        return sorted(

            recommendations,

            key=lambda recommendation: (

                self._priority_score(
                    recommendation.priority
                ),

                recommendation.monthly_savings,

                recommendation.confidence,

            ),

            reverse=True,

        )

    # =====================================================
    # SELECT BEST ENTERPRISE OPTIMIZATION
    # =====================================================

    def _best_enterprise_recommendation(
        self,
        resource: Resource,
    ) -> OptimizationResult | None:

        recommendations = (
            self._collect_optimizer_results(
                resource
            )
        )

        if not recommendations:

            return None

        ranked = (
            self._rank_recommendations(
                recommendations
            )
        )

        best = ranked[0]

        logger.info(

            "Selected optimization: "

            f"{best.optimization_type} "

            f"(₹{best.monthly_savings:.2f}/month)"

        )

        return best
        # =====================================================
    # CONVERT TO LEGACY RESPONSE FORMAT
    # =====================================================

    def _build_report(
        self,
        resource: Resource,
        optimization: OptimizationResult,
        policy_name: str,
    ):

        metadata = optimization.metadata or {}

        actual_cpu = metadata.get(
            "actual_cpu",
            resource.cpu_percent,
        )

        actual_ram = metadata.get(
            "actual_ram",
            resource.ram_percent,
        )

        required_cpu = metadata.get(
            "required_cpu",
            actual_cpu,
        )

        required_ram = metadata.get(
            "required_ram",
            actual_ram,
        )

        return RecommendationResponseBuilder.build(

            resource=resource,

            recommendation=optimization.to_builder_dict(),

            monthly_savings=optimization.monthly_savings,

            yearly_savings=optimization.yearly_savings,

            actual_cpu=actual_cpu,

            actual_ram=actual_ram,

            required_cpu=required_cpu,

            required_ram=required_ram,

            confidence=optimization.confidence,

            risk=optimization.risk,

            policy=policy_name,

        )

    # =====================================================
    # FALLBACK
    # =====================================================

    def _fallback_vm_rightsizing(
        self,
        resource: Resource,
        policy_name: str,
    ):

        logger.info(
            "No enterprise optimization found. "
            "Falling back to VM Rightsizing."
        )

        optimization = self._vm_rightsizing(
            resource,
            policy_name,
        )

        return self._build_report(
            resource,
            optimization,
            policy_name,
        )
        # =====================================================
    # PUBLIC API
    # =====================================================

    def generate_recommendation(
        self,
        resource: Resource,
        policy_name: str = "Balanced",
    ):

        logger.info(
            f"Generating recommendation for "
            f"{resource.instance_type} "
            f"({resource.provider.upper()})"
        )

        # -------------------------------------------------
        # Execute all enterprise optimizers
        # -------------------------------------------------

        enterprise_recommendation = (
            self._best_enterprise_recommendation(
                resource
            )
        )

        # -------------------------------------------------
        # Return highest-ranked enterprise recommendation
        # -------------------------------------------------

        if enterprise_recommendation is not None:

            logger.info(

                "Enterprise optimization selected: "

                f"{enterprise_recommendation.optimization_type}"

            )

            return self._build_report(

                resource,

                enterprise_recommendation,

                policy_name,

            )

        # -------------------------------------------------
        # Fallback to existing VM Rightsizing
        # -------------------------------------------------

        return self._fallback_vm_rightsizing(

            resource,

            policy_name,

        )