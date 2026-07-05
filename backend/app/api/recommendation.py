from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from app.database.database import get_db
from app.database.crud import DatabaseCRUD

from app.models.resource import Resource
from app.models.recommendation_response import RecommendationResponse

from app.recommendation_engine.engine import RecommendationEngine


router = APIRouter(
    prefix="/recommendation",
    tags=["Recommendation"],
)

engine = RecommendationEngine()


# Existing endpoint (kept for manual testing)
@router.post(
    "",
    response_model=RecommendationResponse,
    summary="Generate an optimization recommendation",
)
def generate_recommendation(
    resource: Resource,
) -> RecommendationResponse:

    return engine.generate_recommendation(resource)


# New database-backed endpoint
@router.post(
    "/{resource_id}",
    response_model=RecommendationResponse,
    summary="Generate recommendation for a discovered resource",
)
def generate_recommendation_from_db(
    resource_id: int,
    db: Session = Depends(get_db),
) -> RecommendationResponse:

    resource = DatabaseCRUD.get_resource(
        db,
        resource_id,
    )

    if resource is None:

        raise HTTPException(
            status_code=404,
            detail="Resource not found.",
        )

    recommendation = engine.generate_recommendation(
        resource
    )

    DatabaseCRUD.save_recommendation(

        db=db,

        resource_id=resource.id,

        recommended_instance=recommendation.recommended_instance,

        monthly_savings=recommendation.monthly_savings,

        yearly_savings=recommendation.yearly_savings,

        confidence=recommendation.confidence,

        risk=recommendation.risk,

    )

    return recommendation