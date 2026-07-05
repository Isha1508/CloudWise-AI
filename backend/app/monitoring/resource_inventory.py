from typing import List

from app.monitoring.resource_discovery import ResourceDiscovery
from app.monitoring.metrics_adapter import MetricsAdapter

from app.models.resource import Resource

from app.config.logging_config import logger
from app.config.settings import ResourceDiscoveryConfig


class ResourceInventory:
    """
    Builds the resource inventory from Prometheus.
    """

    def __init__(self):

        self.discovery = ResourceDiscovery()

        self.metrics_adapter = MetricsAdapter()

    def build_inventory(self) -> List[Resource]:

        logger.info(
            "Building resource inventory..."
        )

        discovered_resources = (
            self.discovery.discover_resources()
        )

        inventory: List[Resource] = []

        for discovered in discovered_resources:

            try:

                instance = discovered["instance"]

                logger.info(
                    f"Collecting metrics for {instance}"
                )

                resource_config = ResourceDiscoveryConfig.get_resource_config(
                    instance=instance,
                    job=discovered.get("job"),
                )

                cpu_percent = self._query_metric(
                    (
                        f'100 - (avg by(instance) '
                        f'(rate(node_cpu_seconds_total{{mode="idle",instance="{instance}"}}[5m])) * 100)'
                    ),
                    clamp_percent=True,
                )

                ram_percent = self._query_metric(
                    (
                        f'(1 - (node_memory_MemAvailable_bytes{{instance="{instance}"}} '
                        f'/ node_memory_MemTotal_bytes{{instance="{instance}"}})) * 100'
                    ),
                    clamp_percent=True,
                )

                disk_percent = self._query_metric(
                    (
                        f'100 - ((node_filesystem_avail_bytes{{instance="{instance}",mountpoint="/"}} '
                        f'/ node_filesystem_size_bytes{{instance="{instance}",mountpoint="/"}}) * 100)'
                    ),
                    clamp_percent=True,
                )

                network_bytes_per_second = self._query_metric(
                    (
                        f'rate(node_network_receive_bytes_total{{instance="{instance}"}}[5m])'
                    )
                )

                inventory.append(

                    Resource(

                        provider=resource_config["provider"],

                        instance_type=resource_config["instance_type"],

                        prometheus_instance=instance,

                        vcpu=resource_config["vcpu"],

                        ram_gb=resource_config["ram_gb"],

                        cpu_percent=cpu_percent,

                        ram_percent=ram_percent,

                        disk_percent=disk_percent,

                        network_bytes_per_second=network_bytes_per_second,

                        monthly_cost=resource_config["monthly_cost"],

                    )

                )

            except Exception as exc:

                logger.exception(
                    f"Inventory collection failed for "
                    f"{discovered.get('instance')}: {exc}"
                )

                continue

        logger.info(
            f"Inventory built with {len(inventory)} resources."
        )

        return inventory

    def _query_metric(
        self,
        query: str,
        clamp_percent: bool = False,
    ) -> float:

        result = self.metrics_adapter.query(
            query
        )

        if not result:
            return 0.0

        value = (
            result[0]
            .get("value", [None, 0.0])[1]
        )

        try:
            metric_value = round(
                float(value),
                2,
            )
        except (TypeError, ValueError):
            return 0.0

        if clamp_percent:
            return max(
                0.0,
                min(metric_value, 100.0),
            )

        return max(
            0.0,
            metric_value,
        )
