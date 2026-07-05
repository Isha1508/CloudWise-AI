from apscheduler.schedulers.background import BackgroundScheduler
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.database.crud import DatabaseCRUD

from app.monitoring.resource_discovery import ResourceDiscovery
from app.services.resource_service import ResourceService

from app.recommendation_engine.engine import RecommendationEngine

from app.config.logging_config import logger


class CloudWiseScheduler:

    def __init__(self):

        self.scheduler = BackgroundScheduler()

        self.discovery = ResourceDiscovery()

        self.resource_service = ResourceService()

        self.engine = RecommendationEngine()

    def start(self):

        logger.info(
            "Starting CloudWise Scheduler..."
        )

        self.scheduler.add_job(

            self.run,

            trigger="interval",

            minutes=5,

            id="cloudwise_scheduler",

            replace_existing=True,

            max_instances=1,

        )

        self.scheduler.start()

        logger.info(
            "CloudWise Scheduler started successfully."
        )

    def shutdown(self):

        logger.info(
            "Stopping CloudWise Scheduler..."
        )

        self.scheduler.shutdown()

    def run(self):

        logger.info(
            "Running scheduled discovery cycle..."
        )

        db: Session = SessionLocal()

        try:

            discovered_resources = (
                self.discovery.discover_resources()
            )

            logger.info(
                f"Discovered {len(discovered_resources)} resources."
            )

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
                        f"Added new resource: "
                        f"{resource.prometheus_instance}"
                    )

                else:

                    existing = (
                        DatabaseCRUD.update_resource_metrics(
                            db=db,
                            resource_id=existing.id,
                            cpu_percent=resource.cpu_percent,
                            ram_percent=resource.ram_percent,
                            disk_percent=resource.disk_percent,
                            network_percent=resource.network_percent,
                        )
                    )

                DatabaseCRUD.save_metrics_snapshot(

                    db=db,

                    resource_id=existing.id,

                    cpu_percent=existing.cpu_percent,

                    ram_percent=existing.ram_percent,

                    disk_percent=existing.disk_percent,

                    network_percent=existing.network_percent,

                )

                recommendation = (
                    self.engine.generate_recommendation(
                        existing
                    )
                )

                DatabaseCRUD.save_recommendation(

                    db=db,

                    resource_id=existing.id,

                    recommended_instance=recommendation.recommended_instance,

                    monthly_savings=recommendation.monthly_savings,

                    yearly_savings=recommendation.yearly_savings,

                    confidence=recommendation.confidence,

                    risk=recommendation.risk,

                )

            logger.info(
                "Scheduler cycle completed successfully."
            )

        except Exception as ex:

            logger.exception(
                f"Scheduler failed: {ex}"
            )

        finally:

            db.close()


scheduler = CloudWiseScheduler()