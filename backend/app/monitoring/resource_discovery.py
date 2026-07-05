from typing import List, Dict

from app.monitoring.metrics_adapter import MetricsAdapter
from app.config.logging_config import logger
from app.exceptions.recommendation_exceptions import (
    MetricsUnavailableException,
)


class ResourceDiscovery:
    """
    Discovers all monitored resources from Prometheus.
    """

    def __init__(self):

        self.metrics_adapter = MetricsAdapter()

    def discover_resources(self) -> List[Dict]:

        logger.info(
            "Starting resource discovery..."
        )

        try:

            result = self.metrics_adapter.query("up")

            resources = []

            for metric in result:

                labels = metric.get("metric", {})

                resources.append(
                    {
                        "instance": labels.get("instance"),
                        "job": labels.get("job"),
                        "status": metric.get(
                            "value",
                            [None, "0"],
                        )[1],
                    }
                )

            logger.info(
                f"Discovered {len(resources)} resources."
            )

            return resources

        except Exception as exc:

            logger.exception(
                "Resource discovery failed."
            )

            raise MetricsUnavailableException(
                str(exc)
            )

    # Backward compatibility
    def discover(self):

        return self.discover_resources()