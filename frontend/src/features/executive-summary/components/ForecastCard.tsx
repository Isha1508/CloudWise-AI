import { TrendingUp } from "lucide-react";

import { formatCurrency } from "../../dashboard/utils/formatters";

interface Forecast {
  monthly_savings: number;
  quarterly_savings: number;
  half_year_savings: number;
  yearly_savings: number;
  three_year_projection: number;
  annual_growth_rate: number;
  roi_level: string;
}

interface Props {
  forecast: Forecast;
}

export default function ForecastCard({
  forecast,
}: Props) {
  const items = [
    {
      label: "Monthly",
      value: forecast.monthly_savings,
    },
    {
      label: "Quarterly",
      value: forecast.quarterly_savings,
    },
    {
      label: "6 Months",
      value: forecast.half_year_savings,
    },
    {
      label: "Yearly",
      value: forecast.yearly_savings,
    },
    {
      label: "3 Years",
      value: forecast.three_year_projection,
    },
  ];

  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
        p-8
        shadow-[0_15px_50px_rgba(0,0,0,.30)]
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/10" />

      <div className="relative">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div
              className="
                flex
                h-14
                w-14
                items-center
                justify-center
                rounded-2xl
                border
                border-cyan-400/20
                bg-cyan-500/10
              "
            >
              <TrendingUp
                size={24}
                className="text-cyan-300"
              />
            </div>

            <div>

              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Financial Projection
              </p>

              <h2 className="mt-1 text-3xl font-bold text-white">
                Savings Forecast
              </h2>

            </div>

          </div>

          <div className="text-right">

            <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
              ROI Level
            </p>

            <h2 className="mt-2 text-2xl font-bold text-cyan-300">
              {forecast.roi_level}
            </h2>

          </div>

        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">

          {items.map((item) => (
            <div
              key={item.label}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-md
                p-5
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-cyan-400/20
                hover:bg-white/10
              "
            >
              <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
                {item.label}
              </p>

              <h3 className="mt-4 text-3xl font-bold tracking-tight text-white">
                ₹{formatCurrency(item.value)}
              </h3>
            </div>
          ))}

        </div>

        <div className="mt-10 border-t border-white/10 pt-8">

          <div className="grid gap-6 md:grid-cols-2">

            <div
              className="
                rounded-2xl
                border
                border-emerald-500/20
                bg-emerald-500/10
                p-5
              "
            >
              <p className="text-xs uppercase tracking-[0.18em] text-emerald-300">
                Annual Growth
              </p>

              <h2 className="mt-3 text-4xl font-bold text-emerald-400">
                {forecast.annual_growth_rate}%
              </h2>
            </div>

            <div
              className="
                rounded-2xl
                border
                border-cyan-500/20
                bg-cyan-500/10
                p-5
              "
            >
              <p className="text-xs uppercase tracking-[0.18em] text-cyan-300">
                Investment Quality
              </p>

              <h2 className="mt-3 text-4xl font-bold text-white">
                {forecast.roi_level}
              </h2>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}