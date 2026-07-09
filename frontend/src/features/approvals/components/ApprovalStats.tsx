import {
  CheckCircle2,
  XCircle,
  Clock3,
} from "lucide-react";

interface Props {
  approved: number;
  rejected: number;
  pending: number;
}

export default function ApprovalStats({
  approved,
  rejected,
  pending,
}: Props) {
  const cards = [
    {
      title: "Approved",
      value: approved,
      subtitle: "Ready for execution",
      icon: CheckCircle2,
      color: "emerald",
    },
    {
      title: "Rejected",
      value: rejected,
      subtitle: "Dismissed recommendations",
      icon: XCircle,
      color: "red",
    },
    {
      title: "Pending",
      value: pending,
      subtitle: "Awaiting review",
      icon: Clock3,
      color: "amber",
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        const iconStyle =
          card.color === "emerald"
            ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-300"
            : card.color === "red"
            ? "border-red-500/20 bg-red-500/10 text-red-300"
            : "border-amber-500/20 bg-amber-500/10 text-amber-300";

        const valueStyle =
          card.color === "emerald"
            ? "text-emerald-400"
            : card.color === "red"
            ? "text-red-400"
            : "text-amber-400";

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
              p-6
              shadow-[0_15px_45px_rgba(0,0,0,.25)]
              transition-all
              duration-300
              hover:-translate-y-1
              hover:border-cyan-400/20
              hover:shadow-[0_20px_60px_rgba(34,211,238,.12)]
            "
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-indigo-500/5" />

            <div className="relative">

              <div className="flex items-start justify-between">

                <div>

                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                    {card.title}
                  </p>

                  <h2
                    className={`mt-4 text-5xl font-bold ${valueStyle}`}
                  >
                    {card.value}
                  </h2>

                </div>

                <div
                  className={`
                    flex
                    h-14
                    w-14
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    ${iconStyle}
                  `}
                >
                  <Icon size={24} />
                </div>

              </div>

              <div className="mt-8 border-t border-white/10 pt-5">

                <p className="text-sm leading-6 text-slate-400">
                  {card.subtitle}
                </p>

              </div>

            </div>

          </div>
        );
      })}
    </div>
  );
}