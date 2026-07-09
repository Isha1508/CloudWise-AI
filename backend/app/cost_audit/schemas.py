# backend/app/cost_audit/schemas.py

from datetime import date
from typing import Literal

from pydantic import BaseModel, Field


AuditPreset = Literal["7d", "30d", "60d", "90d", "custom"]


class AuditRequest(BaseModel):
    preset: AuditPreset = "30d"
    start_date: date | None = None
    end_date: date | None = None


class AuditPeriod(BaseModel):
    start_date: date
    end_date: date
    days: int


class AuditSummary(BaseModel):
    total_spend: float = Field(..., ge=0)
    wasted_spend: float = Field(..., ge=0)
    potential_savings: float = Field(..., ge=0)
    efficiency_score: float = Field(..., ge=0, le=100)


class CostTrendPoint(BaseModel):
    date: date
    total_spend: float
    wasted_spend: float
    potential_savings: float


class ResourceBreakdown(BaseModel):
    resource_id: int
    resource_name: str
    provider: str
    resource_type: str
    monthly_cost: float
    total_spend: float
    wasted_spend: float
    potential_savings: float
    utilization: float


class OptimizationOpportunity(BaseModel):
    resource_id: int
    resource_name: str
    recommendation: str
    estimated_monthly_savings: float
    priority: Literal["Low", "Medium", "High"]
    risk: Literal["Low", "Medium", "High"]


class ExecutiveSummary(BaseModel):
    title: str
    description: str
    key_findings: list[str]
    recommendations: list[str]


class CostAuditResponse(BaseModel):
    period: AuditPeriod
    summary: AuditSummary
    trend: list[CostTrendPoint]
    resource_breakdown: list[ResourceBreakdown]
    optimization_opportunities: list[OptimizationOpportunity]
    executive_summary: ExecutiveSummary