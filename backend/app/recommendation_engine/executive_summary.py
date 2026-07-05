from typing import List

from app.models.executive_summary_models import (
    ExecutiveSummary,
    RecommendationAnalysis,
)


class ExecutiveSummaryGenerator:
    """
    Generates an organization-level executive summary from
    multiple recommendation analyses.

    Responsibility:
    - Aggregate savings
    - Calculate average optimization score
    - Count priorities
    - Generate executive message
    """

    def generate(
        self,
        recommendations: List[RecommendationAnalysis],
    ) -> ExecutiveSummary:

        if not recommendations:
            return ExecutiveSummary(
                total_resources=0,
                total_monthly_savings=0,
                total_yearly_savings=0,
                average_optimization_score=0,
                priority_breakdown={
                    "Immediate": 0,
                    "High": 0,
                    "Medium": 0,
                    "Low": 0,
                    "Ignore": 0,
                },
                executive_message="No optimization opportunities found.",
                recommendations=[],
            )

        total_resources = len(recommendations)

        total_monthly_savings = sum(
            recommendation.recommendation.monthly_savings
            for recommendation in recommendations
        )

        total_yearly_savings = sum(
            recommendation.recommendation.yearly_savings
            for recommendation in recommendations
        )

        average_score = round(
            sum(
                recommendation.optimization.optimization_score
                for recommendation in recommendations
            ) / total_resources,
            2,
        )

        priority_breakdown = {
            "Immediate": 0,
            "High": 0,
            "Medium": 0,
            "Low": 0,
            "Ignore": 0,
        }

        for recommendation in recommendations:
            priority = recommendation.optimization.priority
            priority_breakdown[priority] += 1

        return ExecutiveSummary(
            total_resources=total_resources,
            total_monthly_savings=round(
                total_monthly_savings,
                2,
            ),
            total_yearly_savings=round(
                total_yearly_savings,
                2,
            ),
            average_optimization_score=average_score,
            priority_breakdown=priority_breakdown,
            executive_message=self._generate_message(
                total_resources,
                total_monthly_savings,
                priority_breakdown,
            ),
            recommendations=recommendations,
        )

    def _generate_message(
        self,
        total_resources: int,
        monthly_savings: float,
        priority_breakdown: dict,
    ) -> str:

        immediate = priority_breakdown["Immediate"]
        high = priority_breakdown["High"]

        if immediate > 0:
            return (
                f"{immediate} immediate optimization opportunities "
                f"identified with an estimated monthly savings of "
                f"₹{monthly_savings:,.2f}."
            )

        if high > 0:
            return (
                f"{high} high-priority optimization opportunities "
                f"identified with an estimated monthly savings of "
                f"₹{monthly_savings:,.2f}."
            )

        if monthly_savings > 0:
            return (
                f"{total_resources} optimization opportunities "
                f"identified with an estimated monthly savings of "
                f"₹{monthly_savings:,.2f}."
            )

        return "Infrastructure appears to be well optimized."