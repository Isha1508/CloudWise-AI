from app.models.executive_summary_models import WasteAnalysis


class WasteCalculator:
    """
    Calculates estimated cloud cost waste based on
    historical resource utilization.

    Returns:
        WasteAnalysis
    """

    def calculate(
        self,
        current_monthly_cost: float,
        cpu_average: float,
        memory_average: float,
    ) -> WasteAnalysis:

        utilization = self._effective_utilization(
            cpu_average,
            memory_average,
        )

        waste_percentage = max(
            0.0,
            100.0 - utilization,
        )

        wasted_cost_ratio = waste_percentage / 100

        monthly_waste = (
            current_monthly_cost *
            wasted_cost_ratio
        )

        yearly_waste = monthly_waste * 12

        return WasteAnalysis(
            effective_utilization=round(
                utilization,
                2,
            ),

            waste_percentage=round(
                waste_percentage,
                2,
            ),

            wasted_cost_ratio=round(
                wasted_cost_ratio,
                4,
            ),

            estimated_monthly_waste=round(
                monthly_waste,
                2,
            ),

            estimated_yearly_waste=round(
                yearly_waste,
                2,
            ),

            waste_level=self._waste_level(
                waste_percentage,
            ),
        )

    # -----------------------------------------------------
    # Effective Utilization
    # -----------------------------------------------------

    def _effective_utilization(
        self,
        cpu: float,
        memory: float,
    ) -> float:
        """
        CPU generally contributes more towards
        compute utilization than memory.

        Weight:
            CPU    : 60%
            Memory : 40%
        """

        return (
            (cpu * 0.6) +
            (memory * 0.4)
        )

    # -----------------------------------------------------
    # Waste Level
    # -----------------------------------------------------

    def _waste_level(
        self,
        waste_percentage: float,
    ) -> str:

        if waste_percentage >= 70:
            return "Critical"

        if waste_percentage >= 50:
            return "High"

        if waste_percentage >= 30:
            return "Medium"

        if waste_percentage >= 15:
            return "Low"

        return "Minimal"