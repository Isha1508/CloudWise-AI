from app.models.resource import Resource

from app.pricing.pricing_factory import PricingFactory

from app.recommendation_engine.usage_calculator import UsageCalculator
from app.recommendation_engine.buffer_calculator import BufferCalculator
from app.recommendation_engine.savings_calculator import SavingsCalculator
from app.recommendation_engine.confidence_calculator import ConfidenceCalculator
from app.recommendation_engine.risk_calculator import RiskCalculator
from app.recommendation_engine.recommendation_response_builder import (
    RecommendationResponseBuilder,
)

from app.config.logging_config import logger

from app.exceptions.recommendation_exceptions import (
    NoSuitableInstanceException,
)


class RecommendationEngine:

    def __init__(self):
        pass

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

        # Step 1 - Calculate actual resource usage
        actual_cpu, actual_ram = UsageCalculator.calculate(
            resource
        )

        logger.info(
            f"Actual Usage -> "
            f"CPU: {actual_cpu:.2f}, "
            f"RAM: {actual_ram:.2f}"
        )

        # Step 2 - Apply organization policy buffer
        required_cpu, required_ram = BufferCalculator.apply(
            actual_cpu,
            actual_ram,
            policy_name
        )

        logger.info(
            f"Buffered Requirement -> "
            f"CPU: {required_cpu:.2f}, "
            f"RAM: {required_ram:.2f}"
        )

        # Step 3 - Select pricing service
        pricing_service = PricingFactory.get_pricing_service(
            resource.provider
        )

        logger.info(
            f"Pricing provider selected: "
            f"{resource.provider.upper()}"
        )

        # Step 4 - Find the cheapest suitable instance
        recommendation = pricing_service.get_best_instance(
            required_cpu,
            required_ram
        )

        if recommendation is None:

            logger.error(
                "No suitable instance found."
            )

            raise NoSuitableInstanceException(
                "No suitable instance found for the "
                "current workload."
            )

        logger.info(
            f"Recommended Instance: "
            f"{recommendation['instance']}"
        )

        # Step 5 - Calculate savings
        monthly, yearly = SavingsCalculator.calculate(
            resource.monthly_cost,
            recommendation["monthly_cost"]
        )

        logger.info(
            f"Monthly Savings: INR{monthly:.2f}"
        )

        logger.info(
            f"Yearly Savings: INR{yearly:.2f}"
        )

        # Step 6 - Calculate confidence
        confidence = ConfidenceCalculator.calculate()

        # Step 7 - Calculate risk
        risk = RiskCalculator.calculate()

        logger.info(
            f"Confidence: {confidence}%"
        )

        logger.info(
            f"Risk Level: {risk}"
        )

        # Step 8 - Build response
        report = RecommendationResponseBuilder.build(

            resource=resource,

            recommendation=recommendation,

            monthly_savings=monthly,

            yearly_savings=yearly,

            actual_cpu=actual_cpu,

            actual_ram=actual_ram,

            required_cpu=required_cpu,

            required_ram=required_ram,

            confidence=confidence,

            risk=risk,

            policy=policy_name,

        )

        logger.info(
            "Recommendation generated successfully."
        )

        return report