from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

from app.exceptions.recommendation_exceptions import (
    RecommendationException,
    UnsupportedCloudProviderException,
    NoSuitableInstanceException,
    InvalidPolicyException,
    PricingCatalogException,
    MetricsUnavailableException,
)


def register_exception_handlers(app: FastAPI):

    @app.exception_handler(UnsupportedCloudProviderException)
    async def unsupported_provider_handler(
        request: Request,
        exc: UnsupportedCloudProviderException,
    ):
        return JSONResponse(
            status_code=400,
            content={
                "error": "Unsupported Cloud Provider",
                "message": exc.message,
            },
        )

    @app.exception_handler(NoSuitableInstanceException)
    async def no_instance_handler(
        request: Request,
        exc: NoSuitableInstanceException,
    ):
        return JSONResponse(
            status_code=404,
            content={
                "error": "No Suitable Instance",
                "message": exc.message,
            },
        )

    @app.exception_handler(InvalidPolicyException)
    async def invalid_policy_handler(
        request: Request,
        exc: InvalidPolicyException,
    ):
        return JSONResponse(
            status_code=400,
            content={
                "error": "Invalid Policy",
                "message": exc.message,
            },
        )

    @app.exception_handler(PricingCatalogException)
    async def pricing_handler(
        request: Request,
        exc: PricingCatalogException,
    ):
        return JSONResponse(
            status_code=500,
            content={
                "error": "Pricing Catalog Error",
                "message": exc.message,
            },
        )

    @app.exception_handler(MetricsUnavailableException)
    async def metrics_handler(
        request: Request,
        exc: MetricsUnavailableException,
    ):
        return JSONResponse(
            status_code=503,
            content={
                "error": "Metrics Unavailable",
                "message": exc.message,
            },
        )

    @app.exception_handler(RecommendationException)
    async def recommendation_handler(
        request: Request,
        exc: RecommendationException,
    ):
        return JSONResponse(
            status_code=500,
            content={
                "error": "Recommendation Error",
                "message": exc.message,
            },
        )

    @app.exception_handler(Exception)
    async def global_handler(
        request: Request,
        exc: Exception,
    ):
        return JSONResponse(
            status_code=500,
            content={
                "error": "Internal Server Error",
                "message": str(exc),
            },
        )