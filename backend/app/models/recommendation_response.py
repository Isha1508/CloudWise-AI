from pydantic import BaseModel, Field


class RecommendationResponse(BaseModel):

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