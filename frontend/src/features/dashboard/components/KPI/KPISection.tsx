import {
  DollarSign,
  PiggyBank,
  BrainCircuit,
  Server,
} from "lucide-react";

import KPICard from "./KPICard";

const cards = [
  {
    title: "Monthly Cost",
    value: "₹1.25L",
    change: "+8.2%",
    icon: DollarSign,
    iconColor: "#22D3EE",
    chartColor: "#22D3EE",
  },
  {
    title: "Projected Savings",
    value: "₹97K",
    change: "+18.4%",
    icon: PiggyBank,
    iconColor: "#10B981",
    chartColor: "#10B981",
  },
  {
    title: "AI Confidence",
    value: "97%",
    change: "+2.1%",
    icon: BrainCircuit,
    iconColor: "#8B5CF6",
    chartColor: "#8B5CF6",
  },
  {
    title: "Resources",
    value: "184",
    change: "+14",
    icon: Server,
    iconColor: "#F59E0B",
    chartColor: "#F59E0B",
  },
];

export default function KPISection() {
  return (
    <section
      className="
        grid
        gap-6
        md:grid-cols-2
        xl:grid-cols-4
      "
    >
      {cards.map((card) => (
        <KPICard
          key={card.title}
          {...card}
        />
      ))}
    </section>
  );
}