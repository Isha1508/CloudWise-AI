from app.models.recommendation_response import RecommendationResponse


class RecommendationResponseBuilder:
    """
    Builds the API response for a single optimization recommendation.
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

        metadata = recommendation.get(
            "metadata",
            {},
        )

        optimization_type = recommendation.get(
            "optimization_type",
            "VM Rightsizing",
        )

        recommendation_title = recommendation.get(
            "title",
            "Rightsize Instance",
        )

        priority = recommendation.get(
            "priority",
            "Medium",
        )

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
                optimization_type=optimization_type,
                confidence=confidence,
                risk=risk,
            ),

            optimization_type=optimization_type,

            recommendation_title=recommendation_title,

            priority=priority,

            metadata=metadata,
        )

    @staticmethod
    def _reason(
        optimization_type: str,
        confidence: int,
        risk: str,
    ) -> str:

        return (
            f"{optimization_type} was selected based on "
            "resource utilization analysis and optimization "
            "policies. "
            f"The recommendation has a confidence score of "
            f"{confidence}% with an assessed risk level of "
            f"'{risk}'. "
            "The projected savings were calculated using the "
            "current infrastructure configuration together "
            "with the recommended optimization."
        )