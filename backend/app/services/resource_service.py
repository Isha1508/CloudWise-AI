from sqlalchemy.orm import Session

from app.database.crud import DatabaseCRUD
from app.monitoring.resource_inventory import ResourceInventory

from app.config.logging_config import logger


class ResourceService:

    def __init__(self):

        self.inventory = ResourceInventory()

    def synchronize_resources(
        self,
        db: Session,
    ):

        logger.info(
            "Synchronizing resources..."
        )

        discovered_resources = self.inventory.build_inventory()

        existing_resources = DatabaseCRUD.get_resources(db)

        existing_instances = {

            resource.prometheus_instance

            for resource in existing_resources

        }

        new_resources = 0

        for resource in discovered_resources:

            if (
                resource.prometheus_instance
                not in existing_instances
            ):

                DatabaseCRUD.create_resource(
                    db,
                    resource,
                )

                new_resources += 1

        logger.info(
            f"{new_resources} new resources synchronized."
        )

        return DatabaseCRUD.get_resources(db)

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