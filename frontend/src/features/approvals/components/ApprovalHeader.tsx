import { CheckCircle2 } from "lucide-react";

interface Props {
  total: number;
}

export default function ApprovalHeader({
  total,
}: Props) {
  return (
    <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">

      <div>

        <div className="flex items-center gap-4">

          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              border
              border-cyan-400/20
              bg-cyan-500/10
              shadow-[0_0_25px_rgba(34,211,238,.18)]
            "
          >
            <CheckCircle2
              size={26}
              className="text-cyan-300"
            />
          </div>

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              CloudWise AI
            </p>

            <h1 className="mt-1 text-4xl font-bold tracking-tight text-white">
              Approval Workflow
            </h1>

          </div>

        </div>

        <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-400">
          Review every AI-generated optimization before deployment.
          Validate projected savings, operational risk, and business
          impact before executing infrastructure changes.
        </p>

      </div>

      <div
        className="
          relative
          overflow-hidden
          rounded-3xl
          border
          border-cyan-500/20
          bg-white/5
          backdrop-blur-xl
          px-8
          py-6
          shadow-[0_15px_45px_rgba(0,0,0,.28)]
        "
      >

        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/10" />

        <div className="relative">

          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-300">
            Pending Reviews
          </p>

          <h2 className="mt-3 text-5xl font-bold text-white">
            {total}
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Awaiting approval
          </p>

        </div>

      </div>

    </div>
  );
}