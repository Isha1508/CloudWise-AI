from dataclasses import dataclass
from typing import Optional


@dataclass(slots=True)
class OptimizationResult:
    """
    Standard optimization result returned by every optimizer.

    Every optimization module MUST return this object.
    """

    optimization_type: str

    title: str

    description: str

    recommendation: str

    current_cost: float

    optimized_cost: float

    monthly_savings: float

    yearly_savings: float

    confidence: int

    risk: str

    priority: str

    current_value: Optional[str] = None

    recommended_value: Optional[str] = None

    metadata: Optional[dict] = None

    def to_builder_dict(self) -> dict:
        """
        Converts the optimization into the format currently expected
        by RecommendationResponseBuilder.

        This keeps the existing API backward compatible.
        """

        return {

            "instance": self.recommendation,

            "monthly_cost": self.optimized_cost,

            "monthly_savings": self.monthly_savings,

            "yearly_savings": self.yearly_savings,

            "optimization_type": self.optimization_type,

            "title": self.title,

            "description": self.description,

            "priority": self.priority,

            "confidence": self.confidence,

            "risk": self.risk,

            "metadata": self.metadata or {},

        }