from app.models.executive_summary_models import SavingsForecast


class SavingsForecastCalculator:
    """
    Calculates projected savings over multiple time horizons.
    """

    def forecast(
        self,
        monthly_savings: float,
        annual_growth_rate: float = 0.0,
    ) -> SavingsForecast:

        quarterly = monthly_savings * 3

        half_year = monthly_savings * 6

        yearly = monthly_savings * 12

        growth = annual_growth_rate / 100

        year_one = yearly

        year_two = year_one * (1 + growth)

        year_three = year_two * (1 + growth)

        projection = (
            year_one
            + year_two
            + year_three
        )

        return SavingsForecast(

            monthly_savings=round(monthly_savings, 2),

            quarterly_savings=round(quarterly, 2),

            half_year_savings=round(half_year, 2),

            yearly_savings=round(yearly, 2),

            three_year_projection=round(projection, 2),

            annual_growth_rate=annual_growth_rate,

            roi_level=self._roi_level(yearly),

        )

    def _roi_level(
        self,
        yearly_savings: float,
    ) -> str:

        if yearly_savings >= 500000:
            return "Exceptional"

        elif yearly_savings >= 250000:
            return "Excellent"

        elif yearly_savings >= 100000:
            return "High"

        elif yearly_savings >= 50000:
            return "Moderate"

        return "Low"