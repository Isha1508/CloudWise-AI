from .provider_factory import MonitoringProviderFactory

class MonitoringService:

    def __init__(
        self,
        provider: str = "prometheus",
    ):
        self.provider = MonitoringProviderFactory.create(
            provider
        )

    def get_provider_name(self) -> str:
        return self.provider.name()

    def collect_resources(self):
        return self.provider.collect_resources()

    def collect_metrics(self):
        return self.provider.collect_metrics()

    def refresh(self):
        return {
            "provider": self.provider.name(),
            "resources": self.collect_resources(),
            "metrics": self.collect_metrics(),
        }