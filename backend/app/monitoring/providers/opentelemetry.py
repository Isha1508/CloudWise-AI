from app.monitoring.providers.base import MonitoringProvider


class OpenTelemetryProvider(MonitoringProvider):

    def name(self) -> str:
        return "OpenTelemetry"

    def collect_resources(self):
        # Phase 2.2
        # Replace with OpenTelemetry Collector implementation
        return []

    def collect_metrics(self):
        # Phase 2.2
        # Replace with OpenTelemetry Collector implementation
        return []