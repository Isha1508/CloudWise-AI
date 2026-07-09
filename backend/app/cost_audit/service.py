from __future__ import annotations

from datetime import date, timedelta

from .repository import CostAuditRepository
from .schemas import (
    AuditPeriod,
    AuditPreset,
    AuditRequest,
    CostAuditResponse,
)


class CostAuditService:
    def __init__(
        self,
        repository: CostAuditRepository,
    ):
        self.repository = repository

    def get_audit(
        self,
        request: AuditRequest,
    ) -> CostAuditResponse:

        start_date, end_date = self._resolve_dates(
            request,
        )

        audit = self.repository.generate_audit(
            start_date=start_date,
            end_date=end_date,
        )

        return CostAuditResponse(
            period=AuditPeriod(
                start_date=start_date,
                end_date=end_date,
                days=(end_date - start_date).days + 1,
            ),
            summary=audit["summary"],
            trend=sorted(
                audit["trend"],
                key=lambda x: x.date,
            ),
            resource_breakdown=sorted(
                audit["resource_breakdown"],
                key=lambda x: x.total_spend,
                reverse=True,
            ),
            optimization_opportunities=sorted(
                audit["optimization_opportunities"],
                key=lambda x: x.estimated_monthly_savings,
                reverse=True,
            ),
            executive_summary=audit["executive_summary"],
        )

    def _resolve_dates(
        self,
        request: AuditRequest,
    ) -> tuple[date, date]:

        today = date.today()

        preset_days: dict[
            AuditPreset,
            int,
        ] = {
            "7d": 7,
            "30d": 30,
            "60d": 60,
            "90d": 90,
            "custom": 0,
        }

        if request.preset == "custom":

            if (
                request.start_date is None
                or request.end_date is None
            ):
                raise ValueError(
                    "Custom audits require both start_date and end_date."
                )

            if request.start_date > request.end_date:
                raise ValueError(
                    "Start date must be before end date."
                )

            return (
                request.start_date,
                request.end_date,
            )

        days = preset_days[
            request.preset
        ]

        end_date = today

        start_date = (
            today
            - timedelta(days=days - 1)
        )

        return (
            start_date,
            end_date,
        )