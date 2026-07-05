from typing import List

from app.models.executive_summary_models import RecommendationAnalysis


class PriorityRanker:
    """
    Assigns execution priority and ranking to optimization
    recommendations.

    Recommendations are ranked using:

    1. Priority
    2. Optimization Score
    3. Monthly Savings
    4. Waste Level
    """

    PRIORITY_ORDER = {
        "Immediate": 1,
        "High": 2,
        "Medium": 3,
        "Low": 4,
        "Ignore": 5,
    }

    WASTE_ORDER = {
        "Critical": 5,
        "High": 4,
        "Medium": 3,
        "Low": 2,
        "Minimal": 1,
    }

    def rank(
        self,
        recommendations: List[RecommendationAnalysis],
    ) -> List[RecommendationAnalysis]:

        ranked_recommendations = sorted(
            recommendations,
            key=self._sort_key,
        )

        for index, recommendation in enumerate(
            ranked_recommendations,
            start=1,
        ):
            recommendation.rank = index

        return ranked_recommendations

    def _sort_key(
        self,
        recommendation: RecommendationAnalysis,
    ):

        priority = self.PRIORITY_ORDER.get(
            recommendation.optimization.priority,
            5,
        )

        optimization_score = (
            recommendation.optimization.optimization_score
        )

        monthly_savings = (
            recommendation.recommendation.monthly_savings
        )

        waste_level = self.WASTE_ORDER.get(
            recommendation.waste.waste_level,
            1,
        )

        return (
            priority,
            -optimization_score,
            -monthly_savings,
            -waste_level,
        )