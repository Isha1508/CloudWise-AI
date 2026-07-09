from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class RecommendationResponse(BaseModel):

    # =====================================================
    # Existing Fields
    # =====================================================

    current_instance: str

    recommended_instance: str

    current_monthly_cost: float = Field(..., ge=0)

    recommended_monthly_cost: float = Field(..., ge=0)

    monthly_savings: float = Field(..., ge=0)

    yearly_savings: float = Field(..., ge=0)

    actual_cpu_used: float = Field(..., ge=0)

    actual_ram_used: float = Field(..., ge=0)

    required_cpu_after_buffer: float = Field(..., ge=0)

    required_ram_after_buffer: float = Field(..., ge=0)

    optimization_policy: str

    confidence: int = Field(..., ge=0, le=100)

    risk: str

    reason: str

    # =====================================================
    # Phase 2.3 Enterprise Fields
    # =====================================================

    optimization_type: str = "VM Rightsizing"

    recommendation_title: str = "Rightsize Instance"

    priority: str = "Medium"

    metadata: dict = Field(
        default_factory=dict,
    )


class StoredRecommendationResponse(BaseModel):

    id: int

    resource_id: int

    recommended_instance: str

    recommended_monthly_cost: float = Field(..., ge=0)

    monthly_savings: float = Field(..., ge=0)

    yearly_savings: float = Field(..., ge=0)

    confidence: int = Field(..., ge=0, le=100)

    risk: str

    status: str

    optimization_type: str = "VM Rightsizing"

    recommendation_title: str = "Rightsize Instance"

    priority: str = "Medium"

    created_at: datetime

    updated_at: datetime

    model_config = ConfigDict(
        from_attributes=True
    )


class AuditLogResponse(BaseModel):

    id: int

    action: str

    resource: str

    performed_by: str

    timestamp: datetime

    remarks: str

    model_config = ConfigDict(
        from_attributes=True
    )