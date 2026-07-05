from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.models.executive_summary_models import (
    ExecutiveSummary,
)

from app.services.executive_analysis_service import (
    ExecutiveAnalysisService,
)


router = APIRouter(
    prefix="/executive-summary",
    tags=["Executive Summary"],
)

service = ExecutiveAnalysisService()


@router.get(
    "",
    response_model=ExecutiveSummary,
    summary="Generate organization-wide executive summary",
)
def generate_executive_summary(
    db: Session = Depends(get_db),
) -> ExecutiveSummary:

    return service.generate(db)