from typing import List

from prometheus_api_client import PrometheusConnect

from app.config.logging_config import logger
from app.exceptions.recommendation_exceptions import (
    MetricsUnavailableException,
)


class MetricsAdapter:
    """
    Responsible for retrieving metrics from Prometheus.
    """

    def __init__(
        self,
        url: str = "http://localhost:9090",
    ):
        self.prometheus = PrometheusConnect(
            url=url,
            disable_ssl=True,
        )

    def query(
        self,
        query: str,
    ):

        logger.info(
            f"Executing Prometheus query: {query}"
        )

        try:

            result = self.prometheus.custom_query(
                query=query
            )

            logger.info(
                "Prometheus query executed successfully."
            )

            return result

        except Exception as exc:

            logger.exception(
                "Failed to execute Prometheus query."
            )

            raise MetricsUnavailableException(
                str(exc)
            )

    def query_range(
        self,
        query: str,
        start_time,
        end_time,
        step: str = "5m",
    ):

        logger.info(
            f"Executing Prometheus range query: {query}"
        )

        try:

            result = self.prometheus.custom_query_range(

                query=query,

                start_time=start_time,

                end_time=end_time,

                step=step,

            )

            logger.info(
                "Prometheus range query completed."
            )

            return result

        except Exception as exc:

            logger.exception(
                "Failed to execute Prometheus range query."
            )

            raise MetricsUnavailableException(
                str(exc)
            )