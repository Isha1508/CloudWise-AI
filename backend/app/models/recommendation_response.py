from pydantic import BaseModel


class RecommendationResponse(BaseModel):

    current_instance: str
    recommended_instance: str

    current_monthly_cost: float
    recommended_monthly_cost: float

    monthly_savings: float
    yearly_savings: float

    actual_cpu_used: float
    actual_ram_used: float

    required_cpu_after_buffer: float
    required_ram_after_buffer: float

    optimization_policy: str

    confidence: int

    risk: str

    reason: str