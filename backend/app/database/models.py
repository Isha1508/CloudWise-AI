from sqlalchemy import (
    Column,
    Integer,
    Float,
    String,
    DateTime,
    ForeignKey,
)

from sqlalchemy.orm import relationship

from datetime import datetime

from app.database.database import Base


class ResourceModel(Base):
    __tablename__ = "resources"

    id = Column(Integer, primary_key=True, index=True)

    provider = Column(String, nullable=False)

    instance_type = Column(String, nullable=False)

    prometheus_instance = Column(
        String,
        unique=True,
        index=True,
    )

    vcpu = Column(Integer)

    ram_gb = Column(Integer)

    cpu_percent = Column(Float)

    ram_percent = Column(Float)

    disk_percent = Column(Float)

    network_bytes_per_second = Column(Float)

    monthly_cost = Column(Float)

    discovered_at = Column(
        DateTime,
        default=datetime.utcnow,
    )

    recommendations = relationship(
        "RecommendationModel",
        back_populates="resource",
        cascade="all, delete",
    )

    metrics_history = relationship(
        "ResourceMetricsHistoryModel",
        back_populates="resource",
        cascade="all, delete-orphan",
        order_by="ResourceMetricsHistoryModel.collected_at",
    )


class ResourceMetricsHistoryModel(Base):
    __tablename__ = "resource_metrics_history"

    id = Column(
        Integer,
        primary_key=True,
        index=True,
    )

    resource_id = Column(
        Integer,
        ForeignKey("resources.id"),
        nullable=False,
        index=True,
    )

    cpu_percent = Column(
        Float,
        nullable=False,
    )

    ram_percent = Column(
        Float,
        nullable=False,
    )

    disk_percent = Column(
        Float,
        nullable=False,
    )

    network_bytes_per_second = Column(
        Float,
        nullable=False,
    )

    collected_at = Column(
        DateTime,
        default=datetime.utcnow,
        nullable=False,
        index=True,
    )

    resource = relationship(
        "ResourceModel",
        back_populates="metrics_history",
    )


class RecommendationModel(Base):
    __tablename__ = "recommendations"

    id = Column(Integer, primary_key=True, index=True)

    resource_id = Column(
        Integer,
        ForeignKey("resources.id"),
        index=True,
    )

    # New
    optimization_type = Column(
        String,
        nullable=False,
        default="VM Rightsizing",
        index=True,
    )

    recommendation_title = Column(
        String,
        nullable=False,
        default="Rightsize Instance",
    )

    recommended_instance = Column(String)

    recommended_monthly_cost = Column(Float)

    monthly_savings = Column(Float)

    yearly_savings = Column(Float)

    confidence = Column(Integer)

    risk = Column(String)

    # New
    priority = Column(
        String,
        default="Medium",
    )

    status = Column(
        String,
        default="Pending",
        index=True,
    )

    created_at = Column(
        DateTime,
        default=datetime.utcnow,
        index=True,
    )

    updated_at = Column(
        DateTime,
        default=datetime.utcnow,
        onupdate=datetime.utcnow,
    )

    resource = relationship(
        "ResourceModel",
        back_populates="recommendations",
    )

class AuditLogModel(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)

    action = Column(String)

    resource = Column(String)

    performed_by = Column(String)

    timestamp = Column(
        DateTime,
        default=datetime.utcnow,
    )

    remarks = Column(String)
