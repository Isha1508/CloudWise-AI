from datetime import date

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session

from app.database.database import get_db

from .repository import CostAuditRepository
from .schemas import AuditRequest, CostAuditResponse
from .service import CostAuditService

router = APIRouter(
    prefix="/cost-audit",
    tags=["Cost Audit"],
)


@router.get(
    "",
    response_model=CostAuditResponse,
)
def get_cost_audit(
    preset: str = Query(
        default="30d",
        pattern="^(7d|30d|60d|90d|custom)$",
    ),
    start_date: date | None = Query(default=None),
    end_date: date | None = Query(default=None),
    db: Session = Depends(get_db),
):
    try:

        request = AuditRequest(
            preset=preset,
            start_date=start_date,
            end_date=end_date,
        )

        repository = CostAuditRepository(db)

        service = CostAuditService(
            repository,
        )

        return service.get_audit(request)

    except ValueError as exc:

        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )