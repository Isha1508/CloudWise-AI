# backend/app/cost_audit/simulator.py

from __future__ import annotations

from datetime import date, timedelta
from random import Random

from .schemas import (
    AuditSummary,
    CostTrendPoint,
    ExecutiveSummary,
    OptimizationOpportunity,
    ResourceBreakdown,
)


class BillingSimulator:
    def __init__(self, seed: int = 42):
        self.random = Random(seed)

    def generate(
        self,
        resources: list,
        start_date: date,
        end_date: date,
    ) -> dict:
        trend: list[CostTrendPoint] = []
        breakdown: list[ResourceBreakdown] = []
        opportunities: list[OptimizationOpportunity] = []

        total_spend = 0.0
        wasted_spend = 0.0
        potential_savings = 0.0

        total_days = (end_date - start_date).days + 1

        current = start_date
        while current <= end_date:
            day_total = 0.0
            day_waste = 0.0
            day_save = 0.0

            for resource in resources:
                monthly_cost = float(getattr(resource, "monthly_cost", 0.0))

                daily_cost = monthly_cost / 30

                utilization = max(
                    1.0,
                    min(
                        100.0,
                        float(getattr(resource, "cpu_percent", 10.0))
                        + self.random.uniform(-5, 5),
                    ),
                )

                waste_ratio = max(0.0, (30 - utilization) / 30)

                wasted = daily_cost * waste_ratio
                savings = wasted * 0.85

                day_total += daily_cost
                day_waste += wasted
                day_save += savings

            trend.append(
                CostTrendPoint(
                    date=current,
                    total_spend=round(day_total, 2),
                    wasted_spend=round(day_waste, 2),
                    potential_savings=round(day_save, 2),
                )
            )

            total_spend += day_total
            wasted_spend += day_waste
            potential_savings += day_save

            current += timedelta(days=1)

        for resource in resources:
            monthly_cost = float(getattr(resource, "monthly_cost", 0.0))
            utilization = float(getattr(resource, "cpu_percent", 10.0))

            waste_ratio = max(0.0, (30 - utilization) / 30)

            resource_spend = monthly_cost * (total_days / 30)
            resource_waste = resource_spend * waste_ratio
            savings = resource_waste * 0.85

            breakdown.append(
                ResourceBreakdown(
                    resource_id=getattr(resource, "id", 0),
                    resource_name=getattr(resource, "name", "Unknown"),
                    provider=getattr(resource, "provider", "Unknown"),
                    resource_type=getattr(resource, "resource_type", "VM"),
                    monthly_cost=round(monthly_cost, 2),
                    total_spend=round(resource_spend, 2),
                    wasted_spend=round(resource_waste, 2),
                    potential_savings=round(savings, 2),
                    utilization=round(utilization, 2),
                )
            )

            if savings > 0:
                if utilization < 5:
                    recommendation = "Stop idle resource"
                elif utilization < 15:
                    recommendation = "Resize instance"
                else:
                    recommendation = "Review utilization"

                opportunities.append(
                    OptimizationOpportunity(
                        resource_id=getattr(resource, "id", 0),
                        resource_name=getattr(resource, "name", "Unknown"),
                        recommendation=recommendation,
                        estimated_monthly_savings=round(savings, 2),
                        priority="High" if savings > 100 else "Medium",
                        risk="Low",
                    )
                )

        efficiency = (
            100.0
            if total_spend == 0
            else max(0.0, (1 - (wasted_spend / total_spend)) * 100)
        )

        summary = AuditSummary(
            total_spend=round(total_spend, 2),
            wasted_spend=round(wasted_spend, 2),
            potential_savings=round(potential_savings, 2),
            efficiency_score=round(efficiency, 2),
        )

        executive_summary = ExecutiveSummary(
            title="Cloud Cost Audit",
            description=f"Audit completed for {total_days} day(s).",
            key_findings=[
                f"Total spend: ${summary.total_spend:.2f}",
                f"Wasted spend: ${summary.wasted_spend:.2f}",
                f"Potential savings: ${summary.potential_savings:.2f}",
            ],
            recommendations=[
                "Stop idle resources",
                "Resize underutilized instances",
                "Review optimization opportunities",
            ],
        )

        return {
            "summary": summary,
            "trend": trend,
            "resource_breakdown": breakdown,
            "optimization_opportunities": opportunities,
            "executive_summary": executive_summary,
        }