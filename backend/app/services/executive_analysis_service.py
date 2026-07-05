from typing import List

from app.models.executive_summary_models import (
    RecommendationAnalysis,
    RecommendationResult,
    ExecutiveSummary,
)

from app.models.executive_summary_request import (
    ExecutiveSummaryRequest,
)

from app.models.recommendation_response import (
    RecommendationResponse,
)

from app.recommendation_engine.engine import (
    RecommendationEngine,
)

from app.recommendation_engine.trend_analyzer import (
    TrendAnalyzer,
)

from app.recommendation_engine.optimization_score_calculator import (
    OptimizationScoreCalculator,
)

from app.recommendation_engine.waste_calculator import (
    WasteCalculator,
)

from app.recommendation_engine.forecast_calculator import (
    SavingsForecastCalculator,
)

from app.recommendation_engine.explainability import (
    ExplainabilityGenerator,
)

from app.recommendation_engine.priority_ranker import (
    PriorityRanker,
)

from app.recommendation_engine.executive_summary import (
    ExecutiveSummaryGenerator,
)

from app.config.logging_config import logger


class ExecutiveAnalysisService:

    def __init__(self):

        self.recommendation_engine = RecommendationEngine()

        self.trend_analyzer = TrendAnalyzer()

        self.optimization_score_calculator = (
            OptimizationScoreCalculator()
        )

        self.waste_calculator = WasteCalculator()

        self.forecast_calculator = (
            SavingsForecastCalculator()
        )

        self.explainability_generator = (
            ExplainabilityGenerator()
        )

        self.priority_ranker = PriorityRanker()

        self.summary_generator = (
            ExecutiveSummaryGenerator()
        )

    def generate(
        self,
        request: ExecutiveSummaryRequest,
    ) -> ExecutiveSummary:

        logger.info(
            "Generating Executive Summary..."
        )

        analyses: List[RecommendationAnalysis] = []

        for resource in request.resources:

            logger.info(
                f"Processing resource "
                f"{resource.instance_type}"
            )

            recommendation = (
                self.recommendation_engine.generate_recommendation(
                    resource,
                    request.policy_name,
                )
            )

            if not isinstance(
                recommendation,
                RecommendationResponse,
            ):
                continue

            history = HistoryRepository().get_complete_history(instance)

            cpu_history = MetricsParser.parse(history["cpu"])

            memory_history = MetricsParser.parse(history["memory"])

            trend = self.trend_analyzer.analyze(
                cpu_history,
                memory_history,
            )

            optimization = (
                self.optimization_score_calculator.calculate(
                    cpu_average=trend.cpu_average,
                    memory_average=trend.memory_average,
                    monthly_savings=recommendation.monthly_savings,
                    cpu_trend=trend.cpu_trend,
                    cpu_stability=trend.cpu_stability,
                )
            )

            waste = self.waste_calculator.calculate(
                current_monthly_cost=recommendation.current_monthly_cost,
                cpu_average=trend.cpu_average,
                memory_average=trend.memory_average,
            )

            forecast = (
                self.forecast_calculator.forecast(
                    recommendation.monthly_savings
                )
            )

            explainability = (
                self.explainability_generator.generate(
                    current_instance=recommendation.current_instance,
                    recommended_instance=recommendation.recommended_instance,
                    cpu_average=trend.cpu_average,
                    memory_average=trend.memory_average,
                    optimization_score=optimization.optimization_score,
                    priority=optimization.priority,
                    monthly_savings=recommendation.monthly_savings,
                    yearly_savings=recommendation.yearly_savings,
                    cpu_trend=trend.cpu_trend,
                    cpu_stability=trend.cpu_stability,
                    confidence=recommendation.confidence,
                    risk=recommendation.risk,
                )
            )

            analyses.append(

                RecommendationAnalysis(

                    recommendation=RecommendationResult(

                        current_instance=recommendation.current_instance,

                        recommended_instance=recommendation.recommended_instance,

                        current_monthly_cost=recommendation.current_monthly_cost,

                        recommended_monthly_cost=recommendation.recommended_monthly_cost,

                        monthly_savings=recommendation.monthly_savings,

                        yearly_savings=recommendation.yearly_savings,

                        actual_cpu_used=recommendation.actual_cpu_used,

                        actual_ram_used=recommendation.actual_ram_used,

                        required_cpu_after_buffer=recommendation.required_cpu_after_buffer,

                        required_ram_after_buffer=recommendation.required_ram_after_buffer,

                        optimization_policy=recommendation.optimization_policy,

                        confidence=recommendation.confidence,

                        risk=recommendation.risk,

                    ),

                    optimization=optimization,

                    trend_analysis=trend,

                    waste=waste,

                    forecast=forecast,

                    explainability=explainability,

                )

            )

            logger.info(
                f"Completed analysis for "
                f"{resource.instance_type}"
            )

        ranked = self.priority_ranker.rank(
            analyses
        )

        logger.info(
            "Priority ranking completed."
        )

        summary = self.summary_generator.generate(
            ranked
        )

        logger.info(
            f"Executive Summary generated for "
            f"{summary.total_resources} resources."
        )

        return summary