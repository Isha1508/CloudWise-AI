from app.pricing.aws_pricing_service import AWSPricingService
from app.pricing.azure_pricing_service import AzurePricingService
from app.pricing.gcp_pricing_service import GCPPricingService


class PricingFactory:

    @staticmethod
    def get_pricing_service(provider: str):

        provider = provider.upper()

        if provider == "AWS":
            return AWSPricingService()

        elif provider == "AZURE":
            return AzurePricingService()

        elif provider == "GCP":
            return GCPPricingService()

        else:
            raise ValueError(
                f"Unsupported Cloud Provider: {provider}"
            )