from apscheduler.schedulers.background import BackgroundScheduler
from sqlalchemy.orm import Session

from app.database.database import SessionLocal
from app.database.crud import DatabaseCRUD

from app.services.resource_service import ResourceService
from app.recommendation_engine.engine import RecommendationEngine

from app.config.logging_config import logger


class CloudWiseScheduler:

    def __init__(self):

        self.scheduler = BackgroundScheduler()

        self.resource_service = ResourceService()

        self.engine = RecommendationEngine()

    def start(self):

        logger.info(
            "Starting CloudWise Scheduler..."
        )
        logger.info(
            "Running initial scheduler cycle..."
        )

        self.run()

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
            "Running scheduler cycle..."
        )

        db: Session = SessionLocal()

        try:

            resources = self.resource_service.synchronize_resources(
                db
            )

            logger.info(
                f"Processing {len(resources)} resources."
            )

            for db_resource in resources:

                try:

                    resource = (
                        self.resource_service.to_resource_model(
                            db_resource
                        )
                    )

                    recommendation = (
                        self.engine.generate_recommendation(
                            resource
                        )
                    )

                    existing = (
                        DatabaseCRUD.get_recommendations_by_resource(
                            db,
                            db_resource.id,
                        )
                    )

                    if not existing:

                        DatabaseCRUD.save_recommendation(
                            db=db,
                            resource_id=db_resource.id,
                            recommended_instance=recommendation.recommended_instance,
                            recommended_monthly_cost=recommendation.recommended_monthly_cost,
                            monthly_savings=recommendation.monthly_savings,
                            yearly_savings=recommendation.yearly_savings,
                            confidence=recommendation.confidence,
                            risk=recommendation.risk,
                        )

                    else:

                        DatabaseCRUD.update_recommendation(
                            db=db,
                            recommendation_id=existing[0].id,
                            recommended_instance=recommendation.recommended_instance,
                            recommended_monthly_cost=recommendation.recommended_monthly_cost,
                            monthly_savings=recommendation.monthly_savings,
                            yearly_savings=recommendation.yearly_savings,
                            confidence=recommendation.confidence,
                            risk=recommendation.risk,
                        )

                    logger.info(
                        f"Recommendation generated for "
                        f"{db_resource.prometheus_instance}"
                    )

                except Exception as exc:

                    logger.exception(
                        f"Recommendation processing failed for "
                        f"{db_resource.prometheus_instance}: {exc}"
                    )

                    continue

            logger.info(
                "Scheduler cycle completed successfully."
            )

        except Exception as exc:

            logger.exception(
                f"Scheduler execution failed: {exc}"
            )

        finally:

            db.close()


scheduler = CloudWiseScheduler()
