from typing import List

from sqlalchemy.orm import Session

from app.database.crud import DatabaseCRUD

from app.models.executive_summary_models import (
    RecommendationAnalysis,
    RecommendationResult,
    ExecutiveSummary,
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

from app.recommendation_engine.usage_calculator import (
    UsageCalculator,
)

from app.recommendation_engine.buffer_calculator import (
    BufferCalculator,
)

from app.recommendation_engine.executive_summary import (
    ExecutiveSummaryGenerator,
)

from app.services.resource_service import ResourceService

from app.config.logging_config import logger


class ExecutiveAnalysisService:

    def __init__(self):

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
        db: Session,
    ) -> ExecutiveSummary:

        logger.info(
            "Generating Executive Summary..."
        )

        analyses: List[RecommendationAnalysis] = []

        recommendations = DatabaseCRUD.get_recommendations(
            db
        )

        for stored_recommendation in recommendations:

            db_resource = stored_recommendation.resource

            if db_resource is None:
                continue

            resource = ResourceService.to_resource_model(
                db_resource
            )

            logger.info(
                f"Processing resource "
                f"{resource.instance_type}"
            )

            cpu_history = DatabaseCRUD.get_cpu_history(
                db,
                db_resource.id,
            )

            memory_history = DatabaseCRUD.get_memory_history(
                db,
                db_resource.id,
            )

            if not cpu_history:
                cpu_history = [resource.cpu_percent]

            if not memory_history:
                memory_history = [resource.ram_percent]

            trend = self.trend_analyzer.analyze(
                cpu_history,
                memory_history,
            )

            optimization = (
                self.optimization_score_calculator.calculate(
                    cpu_average=trend.cpu_average,
                    memory_average=trend.memory_average,
                    monthly_savings=stored_recommendation.monthly_savings,
                    cpu_trend=trend.cpu_trend,
                    cpu_stability=trend.cpu_stability,
                )
            )

            waste = self.waste_calculator.calculate(
                current_monthly_cost=resource.monthly_cost,
                cpu_average=trend.cpu_average,
                memory_average=trend.memory_average,
            )

            forecast = (
                self.forecast_calculator.forecast(
                    stored_recommendation.monthly_savings
                )
            )

            actual_cpu, actual_ram = UsageCalculator.calculate(
                resource
            )

            required_cpu, required_ram = BufferCalculator.apply(
                actual_cpu,
                actual_ram,
                "Balanced",
            )

            explainability = (
                self.explainability_generator.generate(
                    current_instance=resource.instance_type,
                    recommended_instance=stored_recommendation.recommended_instance,
                    cpu_average=trend.cpu_average,
                    memory_average=trend.memory_average,
                    optimization_score=optimization.optimization_score,
                    priority=optimization.priority,
                    monthly_savings=stored_recommendation.monthly_savings,
                    yearly_savings=stored_recommendation.yearly_savings,
                    cpu_trend=trend.cpu_trend,
                    cpu_stability=trend.cpu_stability,
                    confidence=stored_recommendation.confidence,
                    risk=stored_recommendation.risk,
                )
            )

            analyses.append(

                RecommendationAnalysis(

                    recommendation=RecommendationResult(

                        current_instance=resource.instance_type,

                        recommended_instance=stored_recommendation.recommended_instance,

                        current_monthly_cost=resource.monthly_cost,

                        recommended_monthly_cost=stored_recommendation.recommended_monthly_cost,

                        monthly_savings=stored_recommendation.monthly_savings,

                        yearly_savings=stored_recommendation.yearly_savings,

                        actual_cpu_used=actual_cpu,

                        actual_ram_used=actual_ram,

                        required_cpu_after_buffer=required_cpu,

                        required_ram_after_buffer=required_ram,

                        optimization_policy="Balanced",

                        confidence=stored_recommendation.confidence,

                        risk=stored_recommendation.risk,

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
