import { motion } from "framer-motion";

interface OrbitProps {
  size?: number;
}

export default function Orbit({
  size = 120,
}: OrbitProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className="absolute inset-0"
      animate={{
        rotate: 360,
      }}
      transition={{
        duration: 25,
        ease: "linear",
        repeat: Infinity,
      }}
    >
      <defs>
        <linearGradient
          id="orbitGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
      </defs>

      {/* Orbit Ring */}

      <circle
        cx="60"
        cy="60"
        r="48"
        fill="none"
        stroke="url(#orbitGradient)"
        strokeWidth="2"
        strokeOpacity="0.35"
      />

      {/* Orbit Node */}

      <motion.circle
        cx="60"
        cy="12"
        r="4"
        fill="#38BDF8"
        animate={{
          scale: [1, 1.4, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
      />
    </motion.svg>
  );
}