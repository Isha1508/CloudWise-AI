from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db

from app.services.approval_service import ApprovalService


router = APIRouter(
    prefix="/approval",
    tags=["Approval Workflow"],
)

approval_service = ApprovalService()


@router.post("/{recommendation_id}/approve")
def approve_recommendation(
    recommendation_id: int,
    db: Session = Depends(get_db),
):

    recommendation = approval_service.approve(
        db,
        recommendation_id,
    )

    if recommendation is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found.",
        )

    return recommendation


@router.post("/{recommendation_id}/reject")
def reject_recommendation(
    recommendation_id: int,
    db: Session = Depends(get_db),
):

    recommendation = approval_service.reject(
        db,
        recommendation_id,
    )

    if recommendation is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found.",
        )

    return recommendation


@router.post("/{recommendation_id}/execute")
def execute_recommendation(
    recommendation_id: int,
    db: Session = Depends(get_db),
):

    recommendation = approval_service.execute(
        db,
        recommendation_id,
    )

    if recommendation is None:
        raise HTTPException(
            status_code=404,
            detail="Recommendation not found.",
        )

    return recommendation


@router.get("/audit-history")
def get_audit_history(
    db: Session = Depends(get_db),
):

    return approval_service.get_audit_history(
        db,
    )