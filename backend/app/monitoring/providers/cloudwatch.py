from app.monitoring.providers.base import MonitoringProvider


class CloudWatchProvider(MonitoringProvider):

    def name(self) -> str:
        return "AWS CloudWatch"

    def collect_resources(self):
        # Phase 2.2
        # Replace with boto3 CloudWatch implementation
        return []

    def collect_metrics(self):
        # Phase 2.2
        # Replace with boto3 CloudWatch implementation
        return []