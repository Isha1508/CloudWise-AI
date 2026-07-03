import json
import os

from app.pricing.base_pricing_service import BasePricingService


class AWSPricingService(BasePricingService):

    def __init__(self):

        current_dir = os.path.dirname(os.path.abspath(__file__))

        project_root = os.path.abspath(
            os.path.join(current_dir, "..", "..", "..")
        )

        catalog_path = os.path.join(
            project_root,
            "pricing_catalog",
            "aws.json"
        )

        with open(catalog_path, "r") as file:
            self.instances = json.load(file)

    def get_best_instance(self, required_cpu, required_ram):

        suitable = []

        for instance in self.instances:

            if (
                instance["vcpu"] >= required_cpu
                and
                instance["ram"] >= required_ram
            ):
                suitable.append(instance)

        if not suitable:
            return None

        suitable.sort(
            key=lambda x: x["monthly_cost"]
        )

        return suitable[0]