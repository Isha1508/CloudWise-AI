from app.pricing.base_pricing_service import BasePricingService
from app.pricing.pricing_catalog import AWS_PRICING

from app.config.logging_config import logger

from app.exceptions.recommendation_exceptions import (
    PricingCatalogException,
)


class AWSPricingService(BasePricingService):
    """
    AWS implementation of the pricing service.

    Responsible for selecting the cheapest AWS instance
    that satisfies the required CPU and RAM.
    """

    def get_best_instance(
        self,
        required_cpu: float,
        required_ram: float,
    ):

        logger.info(
            "Searching AWS pricing catalog "
            f"(CPU={required_cpu:.2f}, RAM={required_ram:.2f})"
        )

        if not AWS_PRICING:
            logger.error("AWS pricing catalog is empty.")

            raise PricingCatalogException(
                "AWS pricing catalog is unavailable."
            )

        suitable_instances = []

        for instance in AWS_PRICING:

            if (
                instance["vcpu"] >= required_cpu
                and instance["ram"] >= required_ram
            ):

                suitable_instances.append(instance)

        if not suitable_instances:

            logger.warning(
                "No AWS instance satisfies the required resources."
            )

            return None

        recommendation = min(
            suitable_instances,
            key=lambda instance: instance["monthly_cost"],
        )

        logger.info(
            "Selected AWS instance: "
            f"{recommendation['instance']} "
            f"(INR{recommendation['monthly_cost']}/month)"
        )

        return recommendation