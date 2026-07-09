# backend/app/cost_audit/repository.py

from __future__ import annotations

from sqlalchemy.orm import Session

from app.database.models import ResourceModel

from .simulator import BillingSimulator


class CostAuditRepository:
    def __init__(self, db: Session):
        self.db = db
        self.simulator = BillingSimulator()

    def get_resources(self):
        return (
        self.db.query(ResourceModel)
        .order_by(ResourceModel.id.asc())
        .all()
    )

    def generate_audit(
        self,
        start_date,
        end_date,
    ):
        resources = self.get_resources()

        return self.simulator.generate(
            resources=resources,
            start_date=start_date,
            end_date=end_date,
        )