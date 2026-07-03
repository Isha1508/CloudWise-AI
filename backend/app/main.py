from fastapi import FastAPI

from app.api.recommendation import router as recommendation_router


app = FastAPI(

    title="CloudWise AI",

    version="1.0.0",

    description="Infrastructure Cost Optimization Platform"

)

app.include_router(recommendation_router)