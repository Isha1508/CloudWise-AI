from sqlalchemy.orm import Session
from datetime import datetime

from app.database.models import (
    ResourceModel,
    ResourceMetricsHistoryModel,
    RecommendationModel,
    AuditLogModel,
)

from app.models.resource import Resource


class DatabaseCRUD:

    # ---------------------------------------------------------
    # Resource Operations
    # ---------------------------------------------------------

    @staticmethod
    def create_resource(
        db: Session,
        resource: Resource,
    ):

        db_resource = ResourceModel(
            provider=resource.provider,
            instance_type=resource.instance_type,
            prometheus_instance=resource.prometheus_instance,
            vcpu=resource.vcpu,
            ram_gb=resource.ram_gb,
            cpu_percent=resource.cpu_percent,
            ram_percent=resource.ram_percent,
            disk_percent=resource.disk_percent,
            network_bytes_per_second=resource.network_bytes_per_second,
            monthly_cost=resource.monthly_cost,
        )

        db.add(db_resource)
        db.commit()
        db.refresh(db_resource)

        return db_resource

    @staticmethod
    def get_resources(
        db: Session,
    ):

        return db.query(
            ResourceModel
        ).all()

    @staticmethod
    def get_resource(
        db: Session,
        resource_id: int,
    ):

        return (
            db.query(ResourceModel)
            .filter(
                ResourceModel.id == resource_id
            )
            .first()
        )

    @staticmethod
    def get_resource_by_instance(
        db: Session,
        prometheus_instance: str,
    ):

        return (
            db.query(ResourceModel)
            .filter(
                ResourceModel.prometheus_instance
                == prometheus_instance
            )
            .first()
        )

    @staticmethod
    def update_resource_metrics(
        db: Session,
        resource_id: int,
        cpu_percent: float,
        ram_percent: float,
        disk_percent: float,
        network_bytes_per_second: float,
    ):

        resource = (
            db.query(ResourceModel)
            .filter(
                ResourceModel.id == resource_id
            )
            .first()
        )

        if resource is None:
            return None

        resource.cpu_percent = cpu_percent
        resource.ram_percent = ram_percent
        resource.disk_percent = disk_percent
        resource.network_bytes_per_second = (
            network_bytes_per_second
        )

        db.commit()
        db.refresh(resource)

        return resource

    # ---------------------------------------------------------
    # Metrics History Operations
    # ---------------------------------------------------------

    @staticmethod
    def save_metrics_snapshot(
        db: Session,
        resource_id: int,
        cpu_percent: float,
        ram_percent: float,
        disk_percent: float,
        network_bytes_per_second: float,
    ):

        snapshot = ResourceMetricsHistoryModel(
            resource_id=resource_id,
            cpu_percent=cpu_percent,
            ram_percent=ram_percent,
            disk_percent=disk_percent,
            network_bytes_per_second=network_bytes_per_second,
        )

        db.add(snapshot)
        db.commit()
        db.refresh(snapshot)

        return snapshot

    @staticmethod
    def get_metrics_history(
        db: Session,
        resource_id: int,
        limit: int = 288,
    ):

        return (
            db.query(ResourceMetricsHistoryModel)
            .filter(
                ResourceMetricsHistoryModel.resource_id
                == resource_id
            )
            .order_by(
                ResourceMetricsHistoryModel.collected_at.desc()
            )
            .limit(limit)
            .all()
        )

    @staticmethod
    def get_cpu_history(
        db: Session,
        resource_id: int,
        limit: int = 288,
    ):

        history = DatabaseCRUD.get_metrics_history(
            db,
            resource_id,
            limit,
        )

        return [
            h.cpu_percent
            for h in reversed(history)
        ]

    @staticmethod
    def get_memory_history(
        db: Session,
        resource_id: int,
        limit: int = 288,
    ):

        history = DatabaseCRUD.get_metrics_history(
            db,
            resource_id,
            limit,
        )

        return [
            h.ram_percent
            for h in reversed(history)
        ]

    @staticmethod
    def get_disk_history(
        db: Session,
        resource_id: int,
        limit: int = 288,
    ):

        history = DatabaseCRUD.get_metrics_history(
            db,
            resource_id,
            limit,
        )

        return [
            h.disk_percent
            for h in reversed(history)
        ]

    @staticmethod
    def get_network_history(
        db: Session,
        resource_id: int,
        limit: int = 288,
    ):

        history = DatabaseCRUD.get_metrics_history(
            db,
            resource_id,
            limit,
        )

        return [
            h.network_bytes_per_second
            for h in reversed(history)
        ]

    # ---------------------------------------------------------
    # Recommendation Operations
    # ---------------------------------------------------------

    @staticmethod
    def save_recommendation(
    db: Session,
        resource_id: int,
        recommended_instance: str,
        recommended_monthly_cost: float,
        monthly_savings: float,
        yearly_savings: float,
        confidence: int,
        risk: str,
        optimization_type: str = "VM Rightsizing",
        recommendation_title: str = "Rightsize Instance",
        priority: str = "Medium",
    ):

        recommendation = RecommendationModel(

            resource_id=resource_id,

            optimization_type=optimization_type,

            recommendation_title=recommendation_title,

            recommended_instance=recommended_instance,

            recommended_monthly_cost=recommended_monthly_cost,

            monthly_savings=monthly_savings,

            yearly_savings=yearly_savings,

            confidence=confidence,

            risk=risk,

            priority=priority,

        )

        db.add(recommendation)

        db.commit()

        db.refresh(recommendation)

        return recommendation
        
    
    @staticmethod
    def update_recommendation(
        db: Session,
        recommendation_id: int,
        recommended_instance: str,
        recommended_monthly_cost: float,
        monthly_savings: float,
        yearly_savings: float,
        confidence: int,
        risk: str,
        optimization_type: str = "VM Rightsizing",
        recommendation_title: str = "Rightsize Instance",
        priority: str = "Medium",
    ):

        recommendation = DatabaseCRUD.get_recommendation(
            db,
            recommendation_id,
        )

        if recommendation is None:
            return None

        recommendation.optimization_type = optimization_type

        recommendation.recommendation_title = recommendation_title

        recommendation.priority = priority

        recommendation.recommended_instance = (
            recommended_instance
        )

        recommendation.recommended_monthly_cost = (
            recommended_monthly_cost
        )

        recommendation.monthly_savings = monthly_savings

        recommendation.yearly_savings = yearly_savings

        recommendation.confidence = confidence

        recommendation.risk = risk

        recommendation.updated_at = datetime.utcnow()

        db.commit()

        db.refresh(recommendation)

        return recommendation

    @staticmethod
    def get_recommendations(
        db: Session,
    ):

        return db.query(
            RecommendationModel
        ).all()

    @staticmethod
    def get_recommendation(
        db: Session,
        recommendation_id: int,
    ):

        return (
            db.query(
                RecommendationModel
            )
            .filter(
                RecommendationModel.id
                == recommendation_id
            )
            .first()
        )

    @staticmethod
    def get_recommendations_by_resource(
        db: Session,
        resource_id: int,
    ):

        return (
            db.query(
                RecommendationModel
            )
            .filter(
                RecommendationModel.resource_id
                == resource_id
            )
            .all()
        )

    @staticmethod
    def update_recommendation_status(
        db: Session,
        recommendation_id: int,
        status: str,
    ):

        recommendation = (
            db.query(
                RecommendationModel
            )
            .filter(
                RecommendationModel.id
                == recommendation_id
            )
            .first()
        )

        if recommendation:

            recommendation.status = status

            db.commit()

            db.refresh(
                recommendation
            )

        return recommendation

    # ---------------------------------------------------------
    # Audit Operations
    # ---------------------------------------------------------

    @staticmethod
    def create_audit_log(
        db: Session,
        action: str,
        resource: str,
        performed_by: str,
        remarks: str,
    ):

        audit = AuditLogModel(
            action=action,
            resource=resource,
            performed_by=performed_by,
            remarks=remarks,
        )

        db.add(audit)
        db.commit()
        db.refresh(audit)

        return audit

    @staticmethod
    def get_audit_logs(
        db: Session,
    ):

        return (
            db.query(
                AuditLogModel
            )
            .all()
        )
