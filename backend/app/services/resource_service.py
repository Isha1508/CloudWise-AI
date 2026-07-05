from sqlalchemy.orm import Session

from app.database.crud import DatabaseCRUD
from app.monitoring.resource_inventory import ResourceInventory
from app.models.resource import Resource

from app.config.logging_config import logger


class ResourceService:

    def __init__(self):

        self.inventory = ResourceInventory()

    def synchronize_resources(
        self,
        db: Session,
    ):

        logger.info(
            "Synchronizing discovered resources..."
        )

        discovered_resources = (
            self.inventory.build_inventory()
        )

        synchronized_resources = []

        for resource in discovered_resources:

            existing = (
                DatabaseCRUD.get_resource_by_instance(
                    db,
                    resource.prometheus_instance,
                )
            )

            if existing is None:

                existing = DatabaseCRUD.create_resource(
                    db,
                    resource,
                )

                logger.info(
                    f"Added resource {resource.prometheus_instance}"
                )

            else:

                existing = (
                    DatabaseCRUD.update_resource_metrics(
                        db=db,
                        resource_id=existing.id,
                        cpu_percent=resource.cpu_percent,
                        ram_percent=resource.ram_percent,
                        disk_percent=resource.disk_percent,
                        network_bytes_per_second=resource.network_bytes_per_second,
                    )
                )

            DatabaseCRUD.save_metrics_snapshot(

                db=db,

                resource_id=existing.id,

                cpu_percent=existing.cpu_percent,

                ram_percent=existing.ram_percent,

                disk_percent=existing.disk_percent,

                network_bytes_per_second=existing.network_bytes_per_second,

            )

            synchronized_resources.append(existing)

        logger.info(
            f"Synchronized {len(synchronized_resources)} resources."
        )

        return synchronized_resources

    def get_all_resources(
        self,
        db: Session,
    ):

        return DatabaseCRUD.get_resources(db)

    def get_resource(
        self,
        db: Session,
        resource_id: int,
    ):

        return DatabaseCRUD.get_resource(
            db,
            resource_id,
        )

    @staticmethod
    def to_resource_model(
        db_resource,
    ) -> Resource:

        return Resource(

            provider=db_resource.provider,

            instance_type=db_resource.instance_type,

            prometheus_instance=db_resource.prometheus_instance,

            vcpu=db_resource.vcpu,

            ram_gb=db_resource.ram_gb,

            cpu_percent=db_resource.cpu_percent,

            ram_percent=db_resource.ram_percent,

            disk_percent=db_resource.disk_percent,

            network_bytes_per_second=db_resource.network_bytes_per_second,

            monthly_cost=db_resource.monthly_cost,

        )
