import LiveUtilization from "./Utilization/LiveUtilization";
import RecommendationFeed from "./RecommendationFeed/RecommendationFeed";

export default function DashboardBottom() {
  return (
    <section
  className="
    mt-8
    grid
    items-start
    gap-6
    xl:grid-cols-[1.45fr_1fr]
  "
>
  <div className="min-w-0">
    <LiveUtilization />
  </div>

  <div className="min-w-0">
    <RecommendationFeed />
  </div>
</section>
  );
}