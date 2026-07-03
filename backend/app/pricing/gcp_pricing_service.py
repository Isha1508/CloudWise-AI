from app.pricing.base_pricing_service import BasePricingService


class GCPPricingService(BasePricingService):

    def get_best_instance(self, required_cpu, required_ram):

        raise NotImplementedError(
            "GCP pricing not implemented yet."
        )