from fastapi import APIRouter, HTTPException, Query

from .schemas import (
    MonitoringMetricsResponse,
    MonitoringProvidersResponse,
    MonitoringProviderResponse,
    MonitoringRefreshResponse,
    MonitoringResourcesResponse,
)
from .service import MonitoringService

router = APIRouter(
    prefix="/monitoring",
    tags=["Monitoring"],
)


@router.get(
    "/providers",
    response_model=MonitoringProvidersResponse,
)
def get_supported_providers():

    return MonitoringProvidersResponse(
        providers=[
            MonitoringProviderResponse(
                id="prometheus",
                name="Prometheus",
            ),
            MonitoringProviderResponse(
                id="cloudwatch",
                name="AWS CloudWatch",
            ),
            MonitoringProviderResponse(
                id="azure",
                name="Azure Monitor",
            ),
            MonitoringProviderResponse(
                id="gcp",
                name="Google Cloud Monitoring",
            ),
            MonitoringProviderResponse(
                id="datadog",
                name="Datadog",
            ),
            MonitoringProviderResponse(
                id="opentelemetry",
                name="OpenTelemetry",
            ),
        ]
    )


@router.get(
    "/resources",
    response_model=MonitoringResourcesResponse,
)
def get_resources(
    provider: str = Query("prometheus"),
):
    try:

        service = MonitoringService(provider)

        return MonitoringResourcesResponse(
            provider=service.get_provider_name(),
            resources=service.collect_resources(),
        )

    except ValueError as exc:

        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.get(
    "/metrics",
    response_model=MonitoringMetricsResponse,
)
def get_metrics(
    provider: str = Query("prometheus"),
):
    try:

        service = MonitoringService(provider)

        return MonitoringMetricsResponse(
            provider=service.get_provider_name(),
            metrics=service.collect_metrics(),
        )

    except ValueError as exc:

        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.get(
    "/refresh",
    response_model=MonitoringRefreshResponse,
)
def refresh(
    provider: str = Query("prometheus"),
):
    try:

        service = MonitoringService(provider)

        result = service.refresh()

        return MonitoringRefreshResponse(
            provider=result["provider"],
            resources=result["resources"],
            metrics=result["metrics"],
        )

    except ValueError as exc:

        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )