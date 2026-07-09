import { Brain } from "lucide-react";

interface Props {
  message: string;
}

export default function ExecutiveMessage({
  message,
}: Props) {
  return (
    <div
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-cyan-500/20
        bg-white/5
        backdrop-blur-xl
        p-8
        shadow-[0_15px_50px_rgba(0,0,0,.30)]
      "
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-500/10" />

      <div className="relative">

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
            <Brain
              size={26}
              className="text-cyan-300"
            />
          </div>

          <div>

            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-300">
              CloudWise AI
            </p>

            <h2 className="mt-1 text-3xl font-bold text-white">
              Executive Message
            </h2>

          </div>

        </div>

        <div
          className="
            mt-8
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-6
          "
        >
          <p className="text-lg leading-9 text-slate-300">
            {message}
          </p>
        </div>

      </div>
    </div>
  );
}