from app.models.recommendation_response import RecommendationResponse


class ReportGenerator:

    @staticmethod
    def generate(
        resource,
        recommendation,
        monthly,
        yearly,
        actual_cpu,
        actual_ram,
        required_cpu,
        required_ram,
        confidence,
        risk,
        policy
    ):

        return RecommendationResponse(

            current_instance=resource.instance_type,

            recommended_instance=recommendation["instance"],

            current_monthly_cost=resource.monthly_cost,

            recommended_monthly_cost=recommendation["monthly_cost"],

            monthly_savings=round(monthly, 2),

            yearly_savings=round(yearly, 2),

            actual_cpu_used=round(actual_cpu, 2),

            actual_ram_used=round(actual_ram, 2),

            required_cpu_after_buffer=round(required_cpu, 2),

            required_ram_after_buffer=round(required_ram, 2),

            optimization_policy=policy,

            confidence=confidence,

            risk=risk,

            reason=(
                "The workload has consistently remained below the configured "
                "utilization thresholds. After applying the selected safety "
                "buffer, the workload can safely run on a smaller instance, "
                "resulting in infrastructure cost savings."
            )

        )