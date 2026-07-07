import { motion } from "framer-motion";

interface CloudShapeProps {
  size?: number;
}

export default function CloudShape({
  size = 120,
}: CloudShapeProps) {
  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      animate={{
        scale: [1, 1.03, 1],
      }}
      transition={{
        repeat: Infinity,
        duration: 4,
        ease: "easeInOut",
      }}
    >
      <defs>
        <linearGradient
          id="cloudGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>

        <filter id="cloudGlow">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        filter="url(#cloudGlow)"
        fill="url(#cloudGradient)"
        d="
          M35 78
          C20 78 16 64 25 56
          C25 42 38 34 49 39
          C56 24 79 25 85 43
          C100 43 107 55 101 67
          C98 75 91 79 82 79
          Z
        "
      />
    </motion.svg>
  );
}