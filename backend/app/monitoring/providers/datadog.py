from app.monitoring.providers.base import MonitoringProvider


class DatadogProvider(MonitoringProvider):

    def name(self) -> str:
        return "Datadog"

    def collect_resources(self):
        # Phase 2.2
        # Replace with Datadog API implementation
        return []

    def collect_metrics(self):
        # Phase 2.2
        # Replace with Datadog API implementation
        return []