from fastapi import FastAPI

from app.api.recommendation import (
    router as recommendation_router,
)

from app.api.executive_summary_api import (
    router as executive_summary_router,
)

from app.api.dashboard import (
    router as dashboard_router,
)

from app.api.resources import (
    router as resources_router,
)

from app.api.approval import (
    router as approval_router,
)

from app.database.init_db import (
    initialize_database,
)

from app.exceptions.exception_handlers import (
    register_exception_handlers,
)

from app.scheduler import scheduler

from app.config.logging_config import logger


app = FastAPI(
    title="CloudWise AI",
    version="1.0.0",
    description="AI-Assisted Cloud Cost Optimization Platform",
)


@app.on_event("startup")
def startup():

    logger.info(
        "Initializing database..."
    )

    initialize_database()

    logger.info(
        "Database initialized successfully."
    )

    logger.info(
        "Starting scheduler..."
    )

    scheduler.start()

    logger.info(
        "Scheduler started successfully."
    )


@app.on_event("shutdown")
def shutdown():

    logger.info(
        "Stopping scheduler..."
    )

    scheduler.shutdown()

    logger.info(
        "Scheduler stopped."
    )


register_exception_handlers(app)

app.include_router(recommendation_router)
app.include_router(executive_summary_router)
app.include_router(dashboard_router)
app.include_router(resources_router)
app.include_router(approval_router)


logger.info(
    "CloudWise AI Backend Started Successfully."
)