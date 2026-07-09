import {
  Brain,
  BarChart3,
  TrendingUp,
  Briefcase,
  Lightbulb,
  FileText,
} from "lucide-react";

interface Explainability {
  executive_summary: string;
  resource_analysis: string;
  recommendation_reason: string;
  trend_analysis: string;
  business_impact: string;
  optimization_summary: string;
}

interface Props {
  explainability: Explainability;
}

export default function ExecutiveInsights({
  explainability,
}: Props) {
  const cards = [
    {
      title: "Executive Summary",
      subtitle: "Overall Assessment",
      value: explainability.executive_summary,
      icon: FileText,
      color:
        "border-cyan-500/20 bg-cyan-500/10 text-cyan-300",
    },
    {
      title: "Resource Analysis",
      subtitle: "Infrastructure Health",
      value: explainability.resource_analysis,
      icon: Brain,
      color:
        "border-violet-500/20 bg-violet-500/10 text-violet-300",
    },
    {
      title: "Recommendation Reason",
      subtitle: "Optimization Logic",
      value: explainability.recommendation_reason,
      icon: Lightbulb,
      color:
        "border-amber-500/20 bg-amber-500/10 text-amber-300",
    },
    {
      title: "Trend Analysis",
      subtitle: "Historical Behaviour",
      value: explainability.trend_analysis,
      icon: TrendingUp,
      color:
        "border-emerald-500/20 bg-emerald-500/10 text-emerald-300",
    },
    {
      title: "Business Impact",
      subtitle: "Executive Outcome",
      value: explainability.business_impact,
      icon: Briefcase,
      color:
        "border-blue-500/20 bg-blue-500/10 text-blue-300",
    },
    {
      title: "Optimization Summary",
      subtitle: "AI Conclusion",
      value: explainability.optimization_summary,
      icon: BarChart3,
      color:
        "border-pink-500/20 bg-pink-500/10 text-pink-300",
    },
  ];

  return (
    <div>

      <div className="mb-8">

        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
          CloudWise AI
        </p>

        <h2 className="mt-2 text-3xl font-bold text-white">
          AI Explainability
        </h2>

        <p className="mt-3 max-w-3xl text-slate-400">
          Every optimization recommendation is accompanied by
          transparent reasoning generated from utilization,
          pricing analysis, and business impact.
        </p>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-7
                shadow-[0_15px_45px_rgba(0,0,0,.25)]
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-cyan-400/20
              "
            >
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-indigo-500/5" />

              <div className="relative">

                <div className="flex items-start justify-between">

                  <div>

                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${card.color}`}
                    >
                      <Icon size={22} />
                    </div>

                    <p className="mt-5 text-xs uppercase tracking-[0.20em] text-slate-500">
                      {card.subtitle}
                    </p>

                    <h3 className="mt-2 text-2xl font-bold text-white">
                      {card.title}
                    </h3>

                  </div>

                  <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-cyan-300">
                    AI
                  </div>

                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">

                  <p className="leading-8 text-slate-300">
                    {card.value}
                  </p>

                </div>

              </div>

            </div>
          );
        })}

      </div>

    </div>
  );
}