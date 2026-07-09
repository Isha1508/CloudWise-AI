from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class Resource(BaseModel):
    """
    Represents a cloud resource discovered by the monitoring layer.
    """

    provider: str = Field(
        ...,
        description="Cloud provider",
    )

    instance_type: str = Field(
        ...,
        description="Current instance type",
    )

    prometheus_instance: str = Field(
        ...,
        description="Monitoring target",
    )

    vcpu: int = Field(
        ...,
        gt=0,
    )

    ram_gb: int = Field(
        ...,
        gt=0,
    )

    cpu_percent: float = Field(
        ...,
        ge=0,
        le=100,
    )

    ram_percent: float = Field(
        ...,
        ge=0,
        le=100,
    )

    disk_percent: float = Field(
        ...,
        ge=0,
        le=100,
    )

    network_bytes_per_second: float = Field(
        ...,
        ge=0,
    )

    monthly_cost: float = Field(
        ...,
        ge=0,
    )

    # ==========================================================
    # Phase 2.3
    # Storage Optimization Metadata
    # ==========================================================

    volume_id: str = ""

    volume_size_gb: int = Field(
        default=0,
        ge=0,
    )

    used_storage_gb: float = Field(
        default=0,
        ge=0,
    )

    storage_monthly_cost: float = Field(
        default=0,
        ge=0,
    )

    attached: bool = True

    snapshot_count: int = Field(
        default=0,
        ge=0,
    )

    snapshot_storage_gb: float = Field(
        default=0,
        ge=0,
    )

    load_balancer_attached: bool = False

    kubernetes_node: bool = False

    container_count: int = Field(
        default=0,
        ge=0,
    )


class ResourceResponse(Resource):

    id: int

    discovered_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )