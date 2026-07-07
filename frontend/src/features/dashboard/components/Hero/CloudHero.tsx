import { motion } from "framer-motion";

export default function CloudHero() {
  return (
    <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.45, 0.75, 0.45],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-[340px] w-[340px] rounded-full bg-cyan-500/20 blur-[120px]"
      />

      <motion.div
        animate={{
          scale: [1, 1.12, 1],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-[240px] w-[240px] rounded-full bg-violet-500/20 blur-[90px]"
      />

      {/* Platform Glow */}
      <div className="absolute bottom-16 h-10 w-60 rounded-full bg-cyan-400/20 blur-2xl" />

      {/* Main Platform */}
      <motion.div
        animate={{
          y: [-6, 6],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute bottom-20"
      >
        <div className="relative">
          <div className="h-28 w-28 rotate-45 rounded-2xl border border-cyan-400/20 bg-slate-900 shadow-[0_0_40px_rgba(34,211,238,.25)]" />

          <div className="absolute inset-3 rotate-45 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-slate-800 to-slate-900" />

          <div className="absolute inset-7 rotate-45 rounded-lg bg-gradient-to-br from-cyan-500/25 via-blue-500/20 to-violet-500/25" />

          {/* Cloud */}
          <motion.div
            animate={{
              y: [-8, 8],
              scale: [1, 1.04, 1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
            className="absolute left-1/2 -top-16 -translate-x-1/2"
          >
            <svg
              width="165"
              height="118"
              viewBox="0 0 180 140"
              fill="none"
            >
              <defs>
                <linearGradient
                  id="cloudGradient"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0%" stopColor="#8EE8FF" />
                  <stop offset="45%" stopColor="#3B82F6" />
                  <stop offset="100%" stopColor="#8B5CF6" />
                </linearGradient>

                <filter
                  id="cloudGlow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <path
                filter="url(#cloudGlow)"
                fill="url(#cloudGradient)"
                d="M56 103h67c22 0 39-15 39-35 0-18-13-32-31-34C126 16 109 4 89 4 60 4 37 25 36 52 17 56 4 72 4 91c0 24 22 38 52 38Z"
              />
            </svg>
          </motion.div>

          {/* Light Beam */}
          <div className="absolute left-1/2 top-2 h-14 w-[3px] -translate-x-1/2 bg-gradient-to-b from-cyan-300 via-cyan-400 to-transparent" />
        </div>
      </motion.div>

      {/* Left Cube */}
      <motion.div
        animate={{
          y: [-5, 5],
          rotate: [-3, 3],
        }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute left-6 top-28"
      >
        <div className="relative h-12 w-12 rotate-45 rounded-xl border border-violet-400/20 bg-gradient-to-br from-violet-500/30 to-slate-900 shadow-[0_0_30px_rgba(139,92,246,.45)]">
          <div className="absolute inset-2 rounded-lg border border-violet-300/20" />
        </div>
      </motion.div>

      {/* Right Cube */}
      <motion.div
        animate={{
          y: [5, -5],
          rotate: [3, -3],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          repeatType: "reverse",
          ease: "easeInOut",
        }}
        className="absolute right-8 top-20"
      >
        <div className="relative h-14 w-14 rotate-45 rounded-xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/30 to-slate-900 shadow-[0_0_30px_rgba(34,211,238,.45)]">
          <div className="absolute inset-2 rounded-lg border border-cyan-300/20" />
        </div>
      </motion.div>

      {/* Floating Particles */}
      {Array.from({ length: 16 }).map((_, index) => (
        <motion.span
          key={index}
          animate={{
            y: [-5, 5],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 2 + (index % 3),
            repeat: Infinity,
            repeatType: "reverse",
            delay: index * 0.15,
            ease: "easeInOut",
          }}
          className="absolute h-1.5 w-1.5 rounded-full bg-cyan-300"
          style={{
            left: `${15 + ((index * 8) % 70)}%`,
            top: `${15 + ((index * 7) % 55)}%`,
          }}
        />
      ))}
    </div>
  );
}