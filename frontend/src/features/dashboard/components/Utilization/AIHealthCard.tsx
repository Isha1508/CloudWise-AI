import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface Props {
  confidence: number;
}

export default function AIHealthCard({
  confidence,
}: Props) {
  const percent = Math.round(confidence * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-cyan-500/15
        bg-gradient-to-br
        from-[#101C34]
        via-[#162548]
        to-[#1F3262]
        p-5
      "
    >
      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top,rgba(34,211,238,.15),transparent_70%)]
        "
      />

      <div className="relative z-10 flex items-center justify-between">

        <div>

          <div className="text-xs uppercase tracking-[0.35em] text-cyan-300">
            AI HEALTH
          </div>

          <div className="mt-3 text-5xl font-bold text-white">
            {percent}%
          </div>

          <div className="mt-2 text-slate-400">
            Infrastructure operating normally
          </div>

        </div>

        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "linear",
          }}
          className="
            flex
            h-24
            w-24
            items-center
            justify-center
            rounded-full
            border
            border-cyan-400/20
            bg-cyan-500/10
          "
        >
          <Sparkles
            size={36}
            className="text-cyan-300"
          />
        </motion.div>

      </div>

      <div className="mt-8">

        <div className="h-3 overflow-hidden rounded-full bg-white/10">

          <motion.div
            initial={{
              width: 0,
            }}
            animate={{
              width: `${percent}%`,
            }}
            transition={{
              duration: 1,
            }}
            className="
              h-full
              rounded-full
              bg-gradient-to-r
              from-cyan-400
              to-violet-500
            "
          />

        </div>

      </div>

    </motion.div>
  );
}