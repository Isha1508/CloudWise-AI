from app.models.recommendation_response import RecommendationResponse


class RecommendationResponseBuilder:
    """
    Builds the API response for a single optimization recommendation.

    Responsibility:
    - Convert the internal recommendation results into the
      RecommendationResponse model returned by the REST API.

    This class does NOT:
    - Perform optimization
    - Calculate savings
    - Analyze trends
    - Compute confidence or risk
    """

    @staticmethod
    def build(
        resource,
        recommendation,
        monthly_savings: float,
        yearly_savings: float,
        actual_cpu: float,
        actual_ram: float,
        required_cpu: float,
        required_ram: float,
        confidence: int,
        risk: str,
        policy: str,
    ) -> RecommendationResponse:

        return RecommendationResponse(

            current_instance=resource.instance_type,

            recommended_instance=recommendation["instance"],

            current_monthly_cost=round(
                resource.monthly_cost,
                2,
            ),

            recommended_monthly_cost=round(
                recommendation["monthly_cost"],
                2,
            ),

            monthly_savings=round(
                monthly_savings,
                2,
            ),

            yearly_savings=round(
                yearly_savings,
                2,
            ),

            actual_cpu_used=round(
                actual_cpu,
                2,
            ),

            actual_ram_used=round(
                actual_ram,
                2,
            ),

            required_cpu_after_buffer=round(
                required_cpu,
                2,
            ),

            required_ram_after_buffer=round(
                required_ram,
                2,
            ),

            optimization_policy=policy,

            confidence=confidence,

            risk=risk,

            reason=RecommendationResponseBuilder._reason(
                confidence,
                risk,
            ),
        )

    @staticmethod
    def _reason(
        confidence: int,
        risk: str,
    ) -> str:

        return (
            "Historical resource utilization remained consistently "
            f"below the configured optimization thresholds. "
            f"The recommendation has a confidence score of {confidence}% "
            f"with an assessed risk level of '{risk}'. "
            "After applying the configured safety buffer, the workload "
            "can safely run on a smaller instance while maintaining "
            "expected performance and reducing infrastructure cost."
        )