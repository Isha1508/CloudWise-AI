import DashboardHero from "../Hero/DashboardHero";
import KPISection from "../KPI/KPISection";
import CostTrendChart from "../Charts/CostTrendChart";
import RiskDistribution from "../Charts/RiskDistribution";
import LiveUtilization from "../Utilization/LiveUtilization";
import SavingsForecast from "../AIAssistant/SavingsForecast";
import CloudOverview from "../CloudOverview/CloudOverview";

export default function MainContent() {
  return (
    <div
      className="
        min-w-0
        space-y-8
      "
    >
      <DashboardHero />

      <KPISection />

      <section
        className="
          grid
          items-stretch
          gap-8
          xl:grid-cols-12
        "
      >
        <div className="min-w-0 xl:col-span-8">
          <CostTrendChart />
        </div>

        <div className="min-w-0 xl:col-span-4">
          <RiskDistribution />
        </div>
      </section>

      <section
        className="
        grid
        items-start
        gap-6
        lg:grid-cols-[minmax(0,1fr)_360px]
        "
      >
        <div className="min-w-0">
          <LiveUtilization />
        </div>

        <div className="min-w-0">
          <SavingsForecast />
        </div>
      </section>

      <section>
        <CloudOverview />
      </section>
    </div>
  );
}