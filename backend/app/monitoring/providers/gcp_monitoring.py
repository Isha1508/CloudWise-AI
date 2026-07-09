from app.monitoring.providers.base import MonitoringProvider


class GCPMonitoringProvider(MonitoringProvider):

    def name(self) -> str:
        return "Google Cloud Monitoring"

    def collect_resources(self):
        # Phase 2.2
        # Replace with Google Cloud Monitoring SDK implementation
        return []

    def collect_metrics(self):
        # Phase 2.2
        # Replace with Google Cloud Monitoring SDK implementation
        return []