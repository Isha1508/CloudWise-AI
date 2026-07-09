from pydantic import BaseModel

from app.models.optimization import (
    OptimizationRecommendation,
)


class OptimizationResponse(BaseModel):

    resource: str

    provider: str

    recommendations: list[OptimizationRecommendation]