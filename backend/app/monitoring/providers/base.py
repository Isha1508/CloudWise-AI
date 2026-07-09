from abc import ABC, abstractmethod


class MonitoringProvider(ABC):

    @abstractmethod
    def name(self) -> str:
        ...

    @abstractmethod
    def collect_resources(self):
        ...

    @abstractmethod
    def collect_metrics(self):
        ...