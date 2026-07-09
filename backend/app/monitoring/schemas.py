from pydantic import BaseModel


class MonitoringProviderResponse(BaseModel):
    id: str
    name: str


class MonitoringProvidersResponse(BaseModel):
    providers: list[MonitoringProviderResponse]


class MonitoringResourcesResponse(BaseModel):
    provider: str
    resources: list


class MonitoringMetricsResponse(BaseModel):
    provider: str
    metrics: list


class MonitoringRefreshResponse(BaseModel):
    provider: str
    resources: list
    metrics: list