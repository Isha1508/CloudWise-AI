from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class Resource(BaseModel):
    """
    Represents a cloud resource that CloudWise AI can analyze.

    The Prometheus instance identifies the monitoring target
    from which historical metrics are collected.
    """

    provider: str = Field(
        ...,
        description="Cloud provider (aws, azure, gcp)",
    )

    instance_type: str = Field(
        ...,
        description="Current cloud instance type",
    )

    prometheus_instance: str = Field(
        ...,
        description="Prometheus target (e.g. localhost:9100 or 10.0.0.15:9100)",
    )

    vcpu: int = Field(
        ...,
        gt=0,
        description="Allocated virtual CPUs",
    )

    ram_gb: int = Field(
        ...,
        gt=0,
        description="Allocated RAM in GB",
    )

    cpu_percent: float = Field(
        ...,
        ge=0,
        le=100,
        description="Current CPU utilization (%)",
    )

    ram_percent: float = Field(
        ...,
        ge=0,
        le=100,
        description="Current RAM utilization (%)",
    )

    disk_percent: float = Field(
        ...,
        ge=0,
        le=100,
        description="Current Disk utilization (%)",
    )

    network_bytes_per_second: float = Field(
        ...,
        ge=0,
        description="Current network throughput in bytes per second",
    )

    monthly_cost: float = Field(
        ...,
        ge=0,
        description="Monthly cost of the resource",
    )


class ResourceResponse(Resource):

    id: int

    discovered_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )
