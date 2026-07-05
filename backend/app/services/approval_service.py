from sqlalchemy.orm import Session

from app.database.crud import DatabaseCRUD

from app.config.logging_config import logger


class ApprovalService:

    def approve(
        self,
        db: Session,
        recommendation_id: int,
        performed_by: str = "CloudWise Admin",
    ):

        logger.info(
            f"Approving recommendation {recommendation_id}"
        )

        recommendation = (
            DatabaseCRUD.update_recommendation_status(
                db=db,
                recommendation_id=recommendation_id,
                status="Approved",
            )
        )

        if recommendation is None:
            return None

        DatabaseCRUD.create_audit_log(
            db=db,
            action="APPROVED",
            resource=str(recommendation.resource_id),
            performed_by=performed_by,
            remarks="Recommendation approved.",
        )

        logger.info(
            f"Recommendation {recommendation_id} approved."
        )

        return recommendation

    def reject(
        self,
        db: Session,
        recommendation_id: int,
        performed_by: str = "CloudWise Admin",
    ):

        logger.info(
            f"Rejecting recommendation {recommendation_id}"
        )

        recommendation = (
            DatabaseCRUD.update_recommendation_status(
                db=db,
                recommendation_id=recommendation_id,
                status="Rejected",
            )
        )

        if recommendation is None:
            return None

        DatabaseCRUD.create_audit_log(
            db=db,
            action="REJECTED",
            resource=str(recommendation.resource_id),
            performed_by=performed_by,
            remarks="Recommendation rejected.",
        )

        logger.info(
            f"Recommendation {recommendation_id} rejected."
        )

        return recommendation

    def execute(
        self,
        db: Session,
        recommendation_id: int,
        performed_by: str = "CloudWise Automation",
    ):

        logger.info(
            f"Executing recommendation {recommendation_id}"
        )

        recommendation = (
            DatabaseCRUD.update_recommendation_status(
                db=db,
                recommendation_id=recommendation_id,
                status="Executed",
            )
        )

        if recommendation is None:
            return None

        DatabaseCRUD.create_audit_log(
            db=db,
            action="EXECUTED",
            resource=str(recommendation.resource_id),
            performed_by=performed_by,
            remarks="Optimization executed successfully.",
        )

        logger.info(
            f"Recommendation {recommendation_id} executed."
        )

        return recommendation

    def get_audit_history(
        self,
        db: Session,
    ):

        logger.info(
            "Fetching audit history."
        )

        return DatabaseCRUD.get_audit_logs(db)