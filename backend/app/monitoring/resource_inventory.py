from typing import List

from app.monitoring.resource_discovery import ResourceDiscovery
from app.monitoring.history_repository import HistoryRepository
from app.monitoring.metrics_parser import MetricsParser

from app.models.resource import Resource

from app.config.logging_config import logger


class ResourceInventory:
    """
    Maintains an inventory of all monitored resources
    discovered from Prometheus.
    """

    def __init__(self):

        self.discovery = ResourceDiscovery()

        self.history_repository = HistoryRepository()

    def build_inventory(self) -> List[Resource]:

        logger.info(
            "Building resource inventory..."
        )

        discovered_resources = self.discovery.discover()

        inventory = []

        for resource in discovered_resources:

            instance = resource["instance"]

            logger.info(
                f"Collecting metrics for {instance}"
            )

            history = self.history_repository.get_complete_history(
                instance
            )

            cpu_history = MetricsParser.parse(
                history["cpu"]
            )

            memory_history = MetricsParser.parse(
                history["memory"]
            )

            disk_history = MetricsParser.parse(
                history["disk"]
            )

            network_history = MetricsParser.parse(
                history["network"]
            )

            cpu = (
                sum(cpu_history) / len(cpu_history)
                if cpu_history
                else 0
            )

            memory = (
                sum(memory_history) / len(memory_history)
                if memory_history
                else 0
            )

            disk = (
                sum(disk_history) / len(disk_history)
                if disk_history
                else 0
            )

            network = (
                sum(network_history) / len(network_history)
                if network_history
                else 0
            )

            inventory.append(

                Resource(

                    provider="aws",

                    instance_type="t3.xlarge",

                    prometheus_instance=instance,

                    vcpu=4,

                    ram_gb=16,

                    cpu_percent=round(cpu, 2),

                    ram_percent=round(memory, 2),

                    disk_percent=round(disk, 2),

                    network_percent=round(network, 2),

                    monthly_cost=9300,

                )

            )

        logger.info(
            f"Inventory built with {len(inventory)} resources."
        )

        return inventory