from abc import ABC, abstractmethod


class BasePricingService(ABC):

    @abstractmethod
    def get_best_instance(self, required_cpu, required_ram):
        pass