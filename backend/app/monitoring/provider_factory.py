from app.monitoring.providers.base import MonitoringProvider
from app.monitoring.providers.prometheus import PrometheusProvider
from app.monitoring.providers.cloudwatch import CloudWatchProvider
from app.monitoring.providers.azure_monitor import AzureMonitorProvider
from app.monitoring.providers.gcp_monitoring import GCPMonitoringProvider
from app.monitoring.providers.datadog import DatadogProvider
from app.monitoring.providers.opentelemetry import OpenTelemetryProvider


class MonitoringProviderFactory:

    _providers = {
        "prometheus": PrometheusProvider,
        "cloudwatch": CloudWatchProvider,
        "azure": AzureMonitorProvider,
        "gcp": GCPMonitoringProvider,
        "datadog": DatadogProvider,
        "opentelemetry": OpenTelemetryProvider,
    }

    @classmethod
    def create(
        cls,
        provider: str,
    ) -> MonitoringProvider:

        provider = provider.lower()

        if provider not in cls._providers:
            raise ValueError(
                f"Unsupported monitoring provider: {provider}"
            )

        return cls._providers[provider]()