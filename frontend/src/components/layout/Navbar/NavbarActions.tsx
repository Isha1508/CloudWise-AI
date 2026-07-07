import { motion } from "framer-motion";
import {
  Bell,
  Cloud,
  MoonStar,
  RefreshCw,
  ChevronDown,
} from "lucide-react";

export default function NavbarActions() {
  return (
    <div className="flex items-center gap-3">

      {/* Cloud Provider */}

      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="
          flex
          items-center
          gap-3
          rounded-2xl
          border
          border-cyan-500/20
          bg-cyan-500/10
          px-4
          py-2.5
          transition-all
          hover:border-cyan-400/40
          hover:bg-cyan-500/15
        "
      >
        <div
          className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-xl
            bg-cyan-500/15
          "
        >
          <Cloud
            size={18}
            className="text-cyan-300"
          />
        </div>

        <div className="text-left">

          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.18em]
              text-slate-500
            "
          >
            Provider
          </p>

          <div className="mt-0.5 flex items-center gap-1">

            <span className="text-sm font-semibold text-white">
              AWS
            </span>

            <ChevronDown
              size={14}
              className="text-slate-500"
            />

          </div>

        </div>

      </motion.button>

      {/* Sync */}

      <motion.button
        whileHover={{
          rotate: 90,
          scale: 1.04,
        }}
        whileTap={{
          scale: 0.95,
        }}
        transition={{
          duration: 0.25,
        }}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          border
          border-white/10
          bg-white/[0.05]
          text-slate-300
          transition-all
          hover:border-cyan-400/30
          hover:bg-cyan-500/10
          hover:text-cyan-300
        "
      >
        <RefreshCw size={18} />
      </motion.button>

      {/* Theme */}

      <motion.button
        whileHover={{
          y: -2,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          border
          border-white/10
          bg-white/[0.05]
          text-slate-300
          transition-all
          hover:border-violet-400/30
          hover:bg-violet-500/10
          hover:text-violet-300
        "
      >
        <MoonStar size={18} />
      </motion.button>

      {/* Notifications */}

      <motion.button
        whileHover={{
          y: -2,
        }}
        whileTap={{
          scale: 0.95,
        }}
        className="
          relative
          flex
          h-11
          w-11
          items-center
          justify-center
          rounded-xl
          border
          border-white/10
          bg-white/[0.05]
          text-slate-300
          transition-all
          hover:border-amber-400/30
          hover:bg-amber-500/10
          hover:text-amber-300
        "
      >
        <Bell size={18} />

        <span
          className="
            absolute
            right-2
            top-2
            h-2.5
            w-2.5
            rounded-full
            bg-red-500
            ring-2
            ring-slate-900
          "
        />

      </motion.button>

    </div>
  );
}