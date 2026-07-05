from app.models.executive_summary_models import OptimizationScore


class OptimizationScoreCalculator:
    """
    Calculates the Optimization Opportunity Score.

    Returns a strongly typed OptimizationScore model
    instead of a dictionary.
    """

    MAX_SCORE = 100

    def calculate(
        self,
        cpu_average: float,
        memory_average: float,
        monthly_savings: float,
        cpu_trend: str,
        cpu_stability: str,
    ) -> OptimizationScore:

        cpu_score = self._cpu_score(cpu_average)

        memory_score = self._memory_score(memory_average)

        savings_score = self._savings_score(monthly_savings)

        trend_score = self._trend_score(cpu_trend)

        stability_score = self._stability_score(cpu_stability)

        total_score = (
            cpu_score
            + memory_score
            + savings_score
            + trend_score
            + stability_score
        )

        total_score = min(total_score, self.MAX_SCORE)

        return OptimizationScore(
            cpu_score=cpu_score,
            memory_score=memory_score,
            savings_score=savings_score,
            trend_score=trend_score,
            stability_score=stability_score,
            optimization_score=total_score,
            priority=self._priority(total_score),
        )

    # -----------------------------------------------------
    # CPU Score
    # -----------------------------------------------------

    def _cpu_score(
        self,
        cpu: float,
    ) -> int:

        if cpu <= 20:
            return 30

        if cpu <= 35:
            return 24

        if cpu <= 50:
            return 18

        if cpu <= 65:
            return 12

        if cpu <= 80:
            return 6

        return 0

    # -----------------------------------------------------
    # Memory Score
    # -----------------------------------------------------

    def _memory_score(
        self,
        memory: float,
    ) -> int:

        if memory <= 20:
            return 20

        if memory <= 40:
            return 16

        if memory <= 60:
            return 12

        if memory <= 75:
            return 8

        if memory <= 90:
            return 4

        return 0

    # -----------------------------------------------------
    # Savings Score
    # -----------------------------------------------------

    def _savings_score(
        self,
        savings: float,
    ) -> int:

        if savings >= 10000:
            return 25

        if savings >= 7000:
            return 20

        if savings >= 5000:
            return 16

        if savings >= 3000:
            return 12

        if savings >= 1000:
            return 8

        return 4

    # -----------------------------------------------------
    # Trend Score
    # -----------------------------------------------------

    def _trend_score(
        self,
        trend: str,
    ) -> int:

        trend = trend.lower()

        if trend == "decreasing":
            return 15

        if trend == "stable":
            return 10

        return 2

    # -----------------------------------------------------
    # Stability Score
    # -----------------------------------------------------

    def _stability_score(
        self,
        stability: str,
    ) -> int:

        stability = stability.lower()

        if stability == "highly stable":
            return 10

        if stability == "moderately stable":
            return 6

        return 2

    # -----------------------------------------------------
    # Priority
    # -----------------------------------------------------

    def _priority(
        self,
        score: int,
    ) -> str:

        if score >= 90:
            return "Immediate"

        if score >= 75:
            return "High"

        if score >= 50:
            return "Medium"

        if score >= 30:
            return "Low"

        return "Ignore"