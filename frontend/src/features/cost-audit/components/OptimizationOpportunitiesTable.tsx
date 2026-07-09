interface Opportunity {
  resource_id: number;
  resource_name: string;
  recommendation: string;
  estimated_monthly_savings: number;
  priority: "Low" | "Medium" | "High";
  risk: "Low" | "Medium" | "High";
}

interface Props {
  opportunities: Opportunity[];
}

const priorityStyles = {
  High: "bg-red-500/15 text-red-300",
  Medium: "bg-amber-500/15 text-amber-300",
  Low: "bg-emerald-500/15 text-emerald-300",
};

const riskStyles = {
  High: "bg-red-500/15 text-red-300",
  Medium: "bg-amber-500/15 text-amber-300",
  Low: "bg-cyan-500/15 text-cyan-300",
};

export default function OptimizationOpportunitiesTable({
  opportunities,
}: Props) {
  if (!opportunities.length) {
    return (
      <section className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
        <h2 className="text-2xl font-semibold text-white">
          Optimization Opportunities
        </h2>

        <p className="mt-4 text-gray-400">
          No optimization opportunities found.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">
          Optimization Opportunities
        </h2>

        <span className="rounded-full bg-emerald-500/15 px-4 py-2 text-sm text-emerald-300">
          {opportunities.length} Opportunities
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[850px]">
          <thead className="bg-white/5">
            <tr>
              <th className="px-5 py-4 text-left text-sm font-semibold text-gray-300">
                Resource
              </th>

              <th className="px-5 py-4 text-left text-sm font-semibold text-gray-300">
                Recommendation
              </th>

              <th className="px-5 py-4 text-right text-sm font-semibold text-gray-300">
                Monthly Savings
              </th>

              <th className="px-5 py-4 text-center text-sm font-semibold text-gray-300">
                Priority
              </th>

              <th className="px-5 py-4 text-center text-sm font-semibold text-gray-300">
                Risk
              </th>
            </tr>
          </thead>

          <tbody>
            {opportunities.map((item) => (
              <tr
                key={item.resource_id}
                className="border-t border-white/5 transition hover:bg-white/[0.03]"
              >
                <td className="px-5 py-4 font-medium text-white">
                  {item.resource_name}
                </td>

                <td className="px-5 py-4 text-gray-300">
                  {item.recommendation}
                </td>

                <td className="px-5 py-4 text-right font-semibold text-emerald-400">
                  ₹
                  {item.estimated_monthly_savings.toFixed(2)}
                </td>

                <td className="px-5 py-4 text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      priorityStyles[item.priority]
                    }`}
                  >
                    {item.priority}
                  </span>
                </td>

                <td className="px-5 py-4 text-center">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      riskStyles[item.risk]
                    }`}
                  >
                    {item.risk}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}