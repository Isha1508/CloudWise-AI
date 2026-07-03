from fastapi import APIRouter

from app.models.resource import Resource

from app.recommendation_engine.engine import RecommendationEngine


router = APIRouter()

engine = RecommendationEngine()


@router.post("/recommendation")
def generate(resource: Resource):

    return engine.generate_recommendation(resource)