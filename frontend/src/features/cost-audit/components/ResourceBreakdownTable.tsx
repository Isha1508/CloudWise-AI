interface Resource {
  resource_id: number;
  resource_name: string;
  provider: string;
  resource_type: string;
  monthly_cost: number;
  total_spend: number;
  wasted_spend: number;
  potential_savings: number;
  utilization: number;
}

interface Props {
  resources: Resource[];
}

export default function ResourceBreakdownTable({
  resources,
}: Props) {
  if (resources.length === 0) {
    return (
      <section className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center">
        <h2 className="text-xl font-semibold text-white">
          Resource Breakdown
        </h2>

        <p className="mt-4 text-gray-400">
          No resources found for the selected audit period.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">
          Resource Breakdown
        </h2>

        <span className="rounded-full bg-indigo-500/15 px-4 py-2 text-sm text-indigo-300">
          {resources.length} Resources
        </span>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[950px]">
          <thead className="bg-white/5">
            <tr>
              <th className="px-5 py-4 text-left text-sm font-semibold text-gray-300">
                Resource
              </th>

              <th className="px-5 py-4 text-left text-sm font-semibold text-gray-300">
                Provider
              </th>

              <th className="px-5 py-4 text-left text-sm font-semibold text-gray-300">
                Type
              </th>

              <th className="px-5 py-4 text-right text-sm font-semibold text-gray-300">
                Monthly
              </th>

              <th className="px-5 py-4 text-right text-sm font-semibold text-gray-300">
                Spend
              </th>

              <th className="px-5 py-4 text-right text-sm font-semibold text-gray-300">
                Waste
              </th>

              <th className="px-5 py-4 text-right text-sm font-semibold text-gray-300">
                Savings
              </th>

              <th className="px-5 py-4 text-right text-sm font-semibold text-gray-300">
                Utilization
              </th>
            </tr>
          </thead>

          <tbody>
            {resources.map((resource) => (
              <tr
                key={resource.resource_id}
                className="border-t border-white/5 transition hover:bg-white/[0.03]"
              >
                <td className="px-5 py-4 font-medium text-white">
                  {resource.resource_name}
                </td>

                <td className="px-5 py-4 text-gray-300">
                  {resource.provider}
                </td>

                <td className="px-5 py-4 text-gray-300">
                  {resource.resource_type}
                </td>

                <td className="px-5 py-4 text-right text-white">
                  ₹{resource.monthly_cost.toFixed(2)}
                </td>

                <td className="px-5 py-4 text-right text-white">
                  ₹{resource.total_spend.toFixed(2)}
                </td>

                <td className="px-5 py-4 text-right font-medium text-red-400">
                  ₹{resource.wasted_spend.toFixed(2)}
                </td>

                <td className="px-5 py-4 text-right font-medium text-emerald-400">
                  ₹{resource.potential_savings.toFixed(2)}
                </td>

                <td className="px-5 py-4 text-right">
                  <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-cyan-300">
                    {resource.utilization.toFixed(1)}%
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