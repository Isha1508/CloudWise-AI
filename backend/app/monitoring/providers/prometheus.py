from app.monitoring.providers.base import MonitoringProvider

from app.database.database import SessionLocal
from app.database.crud import DatabaseCRUD


class PrometheusProvider(MonitoringProvider):

    def name(self) -> str:
        return "Prometheus"

    def _serialize(self, resource):
        return {
            "id": resource.id,
            "name": resource.instance_type,
            "provider": resource.provider,
            "resource_type": "Virtual Machine",
            "instance_type": resource.instance_type,
            "vcpu": resource.vcpu,
            "ram_gb": resource.ram_gb,
            "cpu_utilization": round(resource.cpu_percent, 2),
            "memory_utilization": round(resource.ram_percent, 2),
            "disk_utilization": round(resource.disk_percent, 2),
            "network_utilization": round(
                resource.network_bytes_per_second,
                2,
            ),
            "monthly_cost": round(resource.monthly_cost, 2),
            "status": "Running",
    }

    def collect_resources(self):
        db = SessionLocal()

        try:
            resources = DatabaseCRUD.get_resources(db)
            return [self._serialize(r) for r in resources]
        finally:
            db.close()

    def collect_metrics(self):
        return self.collect_resources()