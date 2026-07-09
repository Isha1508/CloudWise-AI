interface ExecutiveSummary {
  title: string;
  description: string;
  key_findings: string[];
  recommendations: string[];
}

interface Props {
  summary: ExecutiveSummary;
}

export default function ExecutiveSummaryCard({
  summary,
}: Props) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h2 className="mb-2 text-2xl font-semibold text-white">
        {summary.title}
      </h2>

      <p className="mb-8 text-gray-300">
        {summary.description}
      </p>

      <div className="grid gap-8 lg:grid-cols-2">
        <section>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Key Findings
          </h3>

          <div className="space-y-3">
            {summary.key_findings.map((finding) => (
              <div
                key={finding}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-gray-300"
              >
                {finding}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h3 className="mb-4 text-lg font-semibold text-white">
            Recommendations
          </h3>

          <div className="space-y-3">
            {summary.recommendations.map((recommendation) => (
              <div
                key={recommendation}
                className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 text-emerald-300"
              >
                {recommendation}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}