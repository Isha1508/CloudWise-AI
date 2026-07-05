from app.models.executive_summary_models import ExplainabilityReport


class ExplainabilityGenerator:
    """
    Generates a human-readable explanation for every
    optimization recommendation.

    Returns:
        ExplainabilityReport
    """

    def generate(
        self,
        current_instance: str,
        recommended_instance: str,
        cpu_average: float,
        memory_average: float,
        optimization_score: int,
        priority: str,
        monthly_savings: float,
        yearly_savings: float,
        cpu_trend: str,
        cpu_stability: str,
        confidence: int,
        risk: str,
    ) -> ExplainabilityReport:

        resource_analysis = self._resource_analysis(
            cpu_average,
            memory_average,
        )

        recommendation_reason = self._recommendation_reason(
            current_instance,
            recommended_instance,
        )

        trend_analysis = self._trend_analysis(
            cpu_trend,
            cpu_stability,
        )

        business_impact = self._business_impact(
            monthly_savings,
            yearly_savings,
        )

        optimization_summary = self._optimization_summary(
            optimization_score,
            priority,
            confidence,
            risk,
        )

        executive_summary = self._executive_summary(
            current_instance,
            recommended_instance,
            monthly_savings,
            priority,
        )

        return ExplainabilityReport(
            executive_summary=executive_summary,
            resource_analysis=resource_analysis,
            recommendation_reason=recommendation_reason,
            trend_analysis=trend_analysis,
            business_impact=business_impact,
            optimization_summary=optimization_summary,
        )

    # -----------------------------------------------------

    def _executive_summary(
        self,
        current_instance: str,
        recommended_instance: str,
        monthly_savings: float,
        priority: str,
    ) -> str:

        return (
            f"CloudWise AI recommends migrating "
            f"{current_instance} to {recommended_instance}. "
            f"This optimization is classified as "
            f"'{priority}' priority and is expected to "
            f"save approximately ₹{monthly_savings:,.2f} "
            f"every month."
        )

    # -----------------------------------------------------

    def _resource_analysis(
        self,
        cpu_average: float,
        memory_average: float,
    ) -> str:

        return (
            f"The resource has maintained an average CPU "
            f"utilization of {cpu_average:.2f}% and an "
            f"average memory utilization of "
            f"{memory_average:.2f}%, indicating that "
            f"allocated capacity exceeds observed demand."
        )

    # -----------------------------------------------------

    def _recommendation_reason(
        self,
        current_instance: str,
        recommended_instance: str,
    ) -> str:

        return (
            f"The current instance '{current_instance}' "
            f"can be safely replaced with "
            f"'{recommended_instance}' while maintaining "
            f"adequate performance based on historical "
            f"resource utilization."
        )

    # -----------------------------------------------------

    def _trend_analysis(
        self,
        trend: str,
        stability: str,
    ) -> str:

        return (
            f"Historical workload analysis indicates a "
            f"'{trend}' utilization trend with "
            f"'{stability}' workload stability. "
            f"This suggests the recommendation is based "
            f"on sustained behavior rather than temporary "
            f"resource fluctuations."
        )

    # -----------------------------------------------------

    def _business_impact(
        self,
        monthly: float,
        yearly: float,
    ) -> str:

        return (
            f"Implementing this recommendation is expected "
            f"to reduce infrastructure costs by "
            f"₹{monthly:,.2f} per month and "
            f"₹{yearly:,.2f} annually."
        )

    # -----------------------------------------------------

    def _optimization_summary(
        self,
        score: int,
        priority: str,
        confidence: int,
        risk: str,
    ) -> str:

        return (
            f"The recommendation achieved an Optimization "
            f"Opportunity Score of {score}/100. "
            f"It is categorized as '{priority}' priority "
            f"with a confidence level of {confidence}% "
            f"and an estimated implementation risk of "
            f"'{risk}'."
        )