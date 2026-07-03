from app.models.resource import Resource

from app.pricing.pricing_factory import PricingFactory

from app.recommendation_engine.usage_calculator import UsageCalculator
from app.recommendation_engine.buffer_calculator import BufferCalculator
from app.recommendation_engine.savings_calculator import SavingsCalculator
from app.recommendation_engine.confidence_calculator import ConfidenceCalculator
from app.recommendation_engine.risk_calculator import RiskCalculator
from app.recommendation_engine.report_generator import ReportGenerator


class RecommendationEngine:

    def __init__(self):
        pass

    def generate_recommendation(
        self,
        resource: Resource,
        policy_name="Balanced"
    ):

        # Step 1 - Calculate actual resource usage
        actual_cpu, actual_ram = UsageCalculator.calculate(
            resource
        )

        # Step 2 - Apply organization policy buffer
        required_cpu, required_ram = BufferCalculator.apply(
            actual_cpu,
            actual_ram,
            policy_name
        )

        # Step 3 - Get pricing service using Factory Pattern
        pricing_service = PricingFactory.get_pricing_service(
            resource.provider
        )

        # Step 4 - Find the cheapest suitable instance
        recommendation = pricing_service.get_best_instance(
            required_cpu,
            required_ram
        )

        if recommendation is None:

            return {

                "status": "No Recommendation",

                "reason":
                "No suitable instance found."

            }

        # Step 5 - Calculate savings
        monthly, yearly = SavingsCalculator.calculate(

            resource.monthly_cost,

            recommendation["monthly_cost"]

        )

        # Step 6 - Calculate confidence
        confidence = ConfidenceCalculator.calculate()

        # Step 7 - Calculate risk
        risk = RiskCalculator.calculate()

        # Step 8 - Generate final report
        report = ReportGenerator.generate(

            resource=resource,

            recommendation=recommendation,

            monthly=monthly,

            yearly=yearly,

            actual_cpu=actual_cpu,

            actual_ram=actual_ram,

            required_cpu=required_cpu,

            required_ram=required_ram,

            confidence=confidence,

            risk=risk,

            policy=policy_name

        )

        return report