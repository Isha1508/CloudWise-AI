from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.cost_audit.routes import router as cost_audit_router
from app.monitoring.routes import router as monitoring_router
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

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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
app.include_router(cost_audit_router)
app.include_router(monitoring_router)


logger.info(
    "CloudWise AI Backend Started Successfully."
)