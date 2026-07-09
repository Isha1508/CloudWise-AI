import DashboardGrid from "../features/dashboard/components/layout/DashboardGrid";

import {
  DashboardProvider,
} from "../features/dashboard/context/DashboardContext";

export default function Dashboard() {
  return (
    <DashboardProvider>
      <DashboardGrid />
    </DashboardProvider>
  );
}