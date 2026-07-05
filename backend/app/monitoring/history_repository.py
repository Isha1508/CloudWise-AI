from datetime import datetime, timedelta

from app.monitoring.metrics_adapter import MetricsAdapter
from app.config.logging_config import logger


class HistoryRepository:
    """
    Repository responsible for retrieving historical
    infrastructure metrics from Prometheus.
    """

    def __init__(self):

        self.metrics_adapter = MetricsAdapter()

    def get_cpu_history(
        self,
        instance: str,
        hours: int = 24,
    ):

        logger.info(
            f"Fetching CPU history for {instance}"
        )

        query = (
            f'100 - (avg by(instance)'
            f'(rate(node_cpu_seconds_total{{mode="idle",instance="{instance}"}}[5m])) * 100)'
        )

        return self.metrics_adapter.query_range(

            query=query,

            start_time=datetime.now() - timedelta(hours=hours),

            end_time=datetime.now(),

            step="5m",

        )

    def get_memory_history(
        self,
        instance: str,
        hours: int = 24,
    ):

        logger.info(
            f"Fetching Memory history for {instance}"
        )

        query = (
            f'(1 - (node_memory_MemAvailable_bytes{{instance="{instance}"}}'
            f' / node_memory_MemTotal_bytes{{instance="{instance}"}})) * 100'
        )

        return self.metrics_adapter.query_range(

            query=query,

            start_time=datetime.now() - timedelta(hours=hours),

            end_time=datetime.now(),

            step="5m",

        )

    def get_disk_history(
        self,
        instance: str,
        hours: int = 24,
    ):

        logger.info(
            f"Fetching Disk history for {instance}"
        )

        query = (
            f'100 - ((node_filesystem_avail_bytes{{instance="{instance}",mountpoint="/"}}'
            f' / node_filesystem_size_bytes{{instance="{instance}",mountpoint="/"}}) * 100)'
        )

        return self.metrics_adapter.query_range(

            query=query,

            start_time=datetime.now() - timedelta(hours=hours),

            end_time=datetime.now(),

            step="5m",

        )

    def get_network_history(
        self,
        instance: str,
        hours: int = 24,
    ):

        logger.info(
            f"Fetching Network history for {instance}"
        )

        query = (
            f'rate(node_network_receive_bytes_total{{instance="{instance}"}}[5m])'
        )

        return self.metrics_adapter.query_range(

            query=query,

            start_time=datetime.now() - timedelta(hours=hours),

            end_time=datetime.now(),

            step="5m",

        )

    def get_complete_history(
        self,
        instance: str,
        hours: int = 24,
    ):

        logger.info(
            f"Fetching complete historical metrics for {instance}"
        )

        return {

            "cpu": self.get_cpu_history(
                instance,
                hours,
            ),

            "memory": self.get_memory_history(
                instance,
                hours,
            ),

            "disk": self.get_disk_history(
                instance,
                hours,
            ),

            "network": self.get_network_history(
                instance,
                hours,
            ),

        }