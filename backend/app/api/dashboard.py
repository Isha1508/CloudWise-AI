from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.dashboard_service import DashboardService


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)

dashboard_service = DashboardService()


@router.get(
    "/",
    summary="Get CloudWise AI Dashboard",
)
def get_dashboard(
    db: Session = Depends(get_db),
):

    return dashboard_service.get_dashboard(
        db
    )