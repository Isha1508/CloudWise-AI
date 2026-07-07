import CostTrendChart from "../Charts/CostTrendChart";
import AIInsightCard from "./AIInsightCard";

export default function AIInsightSection() {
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

      <AIInsightCard />

    </section>
  );
}