from statistics import mean, stdev
from typing import Dict, List

from app.models.executive_summary_models import TrendAnalysis


class TrendAnalyzer:
    """
    Responsible for analyzing historical resource utilization.

    This class ONLY analyzes trends.
    It does NOT recommend optimizations or calculate costs.

    Returns:
        TrendAnalysis (Pydantic Model)
    """

    def analyze(
        self,
        cpu_history: List[float],
        memory_history: List[float],
    ) -> TrendAnalysis:

        cpu_result = self._analyze_metric(cpu_history, "CPU")
        memory_result = self._analyze_metric(memory_history, "Memory")

        safe = (
            cpu_result["trend"] != "Increasing"
            and memory_result["trend"] != "Increasing"
            and cpu_result["stability"] != "Highly Variable"
            and memory_result["stability"] != "Highly Variable"
        )

        return TrendAnalysis(
            cpu_average=cpu_result["average"],
            memory_average=memory_result["average"],
            cpu_peak=cpu_result["peak"],
            memory_peak=memory_result["peak"],
            cpu_min=cpu_result["minimum"],
            memory_min=memory_result["minimum"],
            cpu_trend=cpu_result["trend"],
            memory_trend=memory_result["trend"],
            cpu_stability=cpu_result["stability"],
            memory_stability=memory_result["stability"],
            safe_to_optimize=safe,
        )

    def _analyze_metric(
        self,
        history: List[float],
        metric_name: str,
    ) -> Dict:

        if not history:
            raise ValueError(f"{metric_name} history cannot be empty.")

        avg = round(mean(history), 2)
        peak = max(history)
        minimum = min(history)

        trend = self._calculate_trend(history)
        stability = self._calculate_stability(history)

        return {
            "average": avg,
            "peak": peak,
            "minimum": minimum,
            "trend": trend,
            "stability": stability,
        }

    def _calculate_trend(
        self,
        history: List[float],
    ) -> str:

        if len(history) < 2:
            return "Stable"

        midpoint = len(history) // 2

        first_half = history[:midpoint]
        second_half = history[midpoint:]

        if not first_half or not second_half:
            return "Stable"

        first_avg = mean(first_half)
        second_avg = mean(second_half)

        difference = second_avg - first_avg

        if difference > 5:
            return "Increasing"

        if difference < -5:
            return "Decreasing"

        return "Stable"

    def _calculate_stability(
        self,
        history: List[float],
    ) -> str:

        if len(history) < 2:
            return "Highly Stable"

        deviation = stdev(history)

        if deviation < 5:
            return "Highly Stable"

        if deviation < 15:
            return "Moderately Stable"

        return "Highly Variable"