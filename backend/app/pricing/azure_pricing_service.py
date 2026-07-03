from app.pricing.base_pricing_service import BasePricingService


class AzurePricingService(BasePricingService):

    def get_best_instance(self, required_cpu, required_ram):

        raise NotImplementedError(
            "Azure pricing not implemented yet."
        )