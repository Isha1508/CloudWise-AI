from app.pricing.aws_pricing_service import AWSPricingService
from app.pricing.azure_pricing_service import AzurePricingService
from app.pricing.gcp_pricing_service import GCPPricingService

from app.config.logging_config import logger

from app.exceptions.recommendation_exceptions import (
    UnsupportedCloudProviderException,
)


class PricingFactory:
    """
    Factory responsible for returning the appropriate
    pricing service based on the selected cloud provider.
    """

    @staticmethod
    def get_pricing_service(provider: str):

        provider = provider.lower().strip()

        logger.info(
            f"Selecting pricing service for provider: {provider.upper()}"
        )

        if provider == "aws":
            logger.info("AWS Pricing Service selected.")
            return AWSPricingService()

        elif provider == "azure":
            logger.info("Azure Pricing Service selected.")
            return AzurePricingService()

        elif provider == "gcp":
            logger.info("GCP Pricing Service selected.")
            return GCPPricingService()

        logger.error(
            f"Unsupported cloud provider requested: {provider}"
        )

        raise UnsupportedCloudProviderException(
            f"Unsupported cloud provider: {provider}"
        )