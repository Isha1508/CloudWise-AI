from app.monitoring.providers.base import MonitoringProvider


class AzureMonitorProvider(MonitoringProvider):

    def name(self) -> str:
        return "Azure Monitor"

    def collect_resources(self):
        # Phase 2.2
        # Replace with Azure Monitor SDK implementation
        return []

    def collect_metrics(self):
        # Phase 2.2
        # Replace with Azure Monitor SDK implementation
        return []