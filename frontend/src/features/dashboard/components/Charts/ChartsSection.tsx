import CostTrendChart from "./CostTrendChart";
import RiskDistribution from "./RiskDistribution";

export default function ChartsSection() {
  return (
    <section
      className="
        mt-8
        grid
        gap-6
        xl:grid-cols-3
      "
    >
      <div className="xl:col-span-2">

        <CostTrendChart />

      </div>

      <RiskDistribution />

    </section>
  );
}