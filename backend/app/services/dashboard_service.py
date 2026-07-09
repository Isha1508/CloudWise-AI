from sqlalchemy.orm import Session
from pydantic import BaseModel, Field

from app.database.crud import DatabaseCRUD

from app.recommendation_engine.optimization_score_calculator import (
    OptimizationScoreCalculator,
)

from app.recommendation_engine.waste_calculator import (
    WasteCalculator,
)

from app.config.logging_config import logger


class DashboardResponse(BaseModel):

    total_resources: int = Field(..., ge=0)

    total_recommendations: int = Field(..., ge=0)

    healthy_resources: int = Field(..., ge=0)

    critical_resources: int = Field(..., ge=0)

    total_monthly_cost: float = Field(..., ge=0)

    estimated_monthly_waste: float = Field(..., ge=0)

    estimated_monthly_savings: float = Field(..., ge=0)

    average_optimization_score: float = Field(..., ge=0, le=100)


class DashboardService:

    def __init__(self):

        self.optimization_calculator = (
            OptimizationScoreCalculator()
        )

        self.waste_calculator = WasteCalculator()

    def get_dashboard(
        self,
        db: Session,
    ):

        logger.info(
            "Generating dashboard..."
        )

        resources = DatabaseCRUD.get_resources(
            db
        )

        recommendations = (
            DatabaseCRUD.get_recommendations(
                db
            )
        )

        total_resources = len(resources)

        total_recommendations = len(
            recommendations
        )

        healthy = 0
        critical = 0

        total_monthly_cost = 0

        estimated_monthly_waste = 0

        estimated_monthly_savings = 0

        optimization_scores = []

        for resource in resources:

            total_monthly_cost += (
                resource.monthly_cost
            )

            resource_recommendations = [
                recommendation
                for recommendation in recommendations
                if recommendation.resource_id == resource.id
            ]

            if resource_recommendations:

                recommendation = resource_recommendations[0]

                if recommendation.priority in ("Low", "Ignore"):
                    healthy += 1
                else:
                    critical += 1

                monthly_savings = recommendation.monthly_savings

            else:

                monthly_savings = resource.monthly_cost * 0.20

            optimization = self.optimization_calculator.calculate(
                cpu_average=resource.cpu_percent,
                memory_average=resource.ram_percent,
                monthly_savings=recommendation.monthly_savings,
                cpu_trend="Stable",
                cpu_stability="Highly Stable",
            )

            optimization_scores.append(
                optimization.optimization_score
            )

            waste = (
                self.waste_calculator.calculate(
                    current_monthly_cost=resource.monthly_cost,
                    cpu_average=resource.cpu_percent,
                    memory_average=resource.ram_percent,
                )
            )

            estimated_monthly_waste += (
                waste.estimated_monthly_waste
            )

            estimated_monthly_savings += (
                waste.estimated_monthly_waste
            )

            if optimization.priority in (
                "Low",
                "Ignore",
            ):

                healthy += 1

            else:

                critical += 1

        average_score = (
            round(
                sum(optimization_scores)
                / len(optimization_scores),
                2,
            )
            if optimization_scores
            else 0
        )

        logger.info(
            "Dashboard generated successfully."
        )

        return {

            "total_resources": total_resources,

            "total_recommendations": total_recommendations,

            "healthy_resources": healthy,

            "critical_resources": critical,

            "total_monthly_cost": round(
                total_monthly_cost,
                2,
            ),

            "estimated_monthly_waste": round(
                estimated_monthly_waste,
                2,
            ),

            "estimated_monthly_savings": round(
                estimated_monthly_savings,
                2,
            ),

            "average_optimization_score": average_score,

        }
