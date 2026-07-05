from typing import Dict, List

from pydantic import BaseModel, Field


# ==========================================================
# Trend Analysis
# ==========================================================

class TrendAnalysis(BaseModel):
    cpu_average: float = Field(..., ge=0, le=100)
    memory_average: float = Field(..., ge=0, le=100)

    cpu_peak: float = Field(..., ge=0, le=100)
    memory_peak: float = Field(..., ge=0, le=100)

    cpu_min: float = Field(..., ge=0, le=100)
    memory_min: float = Field(..., ge=0, le=100)

    cpu_trend: str
    memory_trend: str

    cpu_stability: str
    memory_stability: str

    safe_to_optimize: bool


# ==========================================================
# Optimization Score
# ==========================================================

class OptimizationScore(BaseModel):
    cpu_score: int = Field(..., ge=0)

    memory_score: int = Field(..., ge=0)

    savings_score: int = Field(..., ge=0)

    trend_score: int = Field(..., ge=0)

    stability_score: int = Field(..., ge=0)

    optimization_score: int = Field(..., ge=0, le=100)

    priority: str


# ==========================================================
# Waste Analysis
# ==========================================================

class WasteAnalysis(BaseModel):
    effective_utilization: float = Field(..., ge=0, le=100)

    waste_percentage: float = Field(..., ge=0, le=100)

    wasted_cost_ratio: float = Field(..., ge=0, le=1)

    estimated_monthly_waste: float = Field(..., ge=0)

    estimated_yearly_waste: float = Field(..., ge=0)

    waste_level: str


# ==========================================================
# Savings Forecast
# ==========================================================

class SavingsForecast(BaseModel):
    monthly_savings: float = Field(..., ge=0)

    quarterly_savings: float = Field(..., ge=0)

    half_year_savings: float = Field(..., ge=0)

    yearly_savings: float = Field(..., ge=0)

    three_year_projection: float = Field(..., ge=0)

    annual_growth_rate: float = Field(..., ge=0)

    roi_level: str


# ==========================================================
# Explainability Report
# ==========================================================

class ExplainabilityReport(BaseModel):
    executive_summary: str

    resource_analysis: str

    recommendation_reason: str

    trend_analysis: str

    business_impact: str

    optimization_summary: str


# ==========================================================
# Recommendation Result
# ==========================================================

class RecommendationResult(BaseModel):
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


# ==========================================================
# Individual Recommendation Analysis
# ==========================================================

class RecommendationAnalysis(BaseModel):
    recommendation: RecommendationResult

    optimization: OptimizationScore

    trend_analysis: TrendAnalysis

    waste: WasteAnalysis

    forecast: SavingsForecast

    explainability: ExplainabilityReport

    rank: int | None = Field(
        default=None,
        ge=1,
    )


# ==========================================================
# Executive Summary
# ==========================================================

class ExecutiveSummary(BaseModel):
    total_resources: int = Field(..., ge=0)

    total_monthly_savings: float = Field(..., ge=0)

    total_yearly_savings: float = Field(..., ge=0)

    average_optimization_score: float = Field(
        ...,
        ge=0,
        le=100,
    )

    priority_breakdown: Dict[str, int]

    executive_message: str

    recommendations: List[RecommendationAnalysis]