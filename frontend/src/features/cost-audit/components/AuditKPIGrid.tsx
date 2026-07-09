interface Props {
  summary: {
    total_spend: number;
    wasted_spend: number;
    potential_savings: number;
    efficiency_score: number;
  };
}

function KPICard({
  title,
  value,
  accent,
}: {
  title: string;
  value: string;
  accent: string;
}) {
  return (
    <div
      className="
        rounded-3xl
        border
        border-white/10
        bg-white/5
        p-6
      "
    >
      <p className="text-sm text-gray-400">
        {title}
      </p>

      <h2
        className={`mt-4 text-4xl font-bold ${accent}`}
      >
        {value}
      </h2>
    </div>
  );
}

export default function AuditKPIGrid({
  summary,
}: Props) {
  return (
    <section
      className="
        grid
        gap-6
        lg:grid-cols-4
      "
    >
      <KPICard
        title="Total Spend"
        value={`₹${summary.total_spend.toFixed(2)}`}
        accent="text-white"
      />

      <KPICard
        title="Wasted Spend"
        value={`₹${summary.wasted_spend.toFixed(2)}`}
        accent="text-red-400"
      />

      <KPICard
        title="Potential Savings"
        value={`₹${summary.potential_savings.toFixed(2)}`}
        accent="text-emerald-400"
      />

      <KPICard
        title="Efficiency"
        value={`${summary.efficiency_score.toFixed(1)}%`}
        accent="text-cyan-400"
      />
    </section>
  );
}