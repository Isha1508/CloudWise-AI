import { motion } from "framer-motion";

import Orbit from "./Orbit";
import CloudShape from "./CloudShape";
import AnalyticsBars from "./AnalyticsBars";
import CircuitNodes from "./CircuitNodes";

interface CloudWiseLogoProps {
  size?: number;
}

export default function CloudWiseLogo({
  size = 120,
}: CloudWiseLogoProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
      }}
      transition={{
        duration: 0.3,
      }}
      className="relative"
      style={{
        width: size,
        height: size,
      }}
    >
      {/* Ambient Glow */}

      <motion.div
        className="
          absolute
          inset-0
          rounded-full
          bg-cyan-400/20
          blur-3xl
        "
        animate={{
          opacity: [0.25, 0.45, 0.25],
          scale: [1, 1.08, 1],
        }}
        transition={{
          repeat: Infinity,
          duration: 3,
        }}
      />

      {/* Orbit */}

      <div className="absolute inset-0">
        <Orbit size={size} />
      </div>

      {/* Cloud */}

      <div className="absolute inset-0">
        <CloudShape size={size} />
      </div>

      {/* Analytics */}

      <div className="absolute inset-0">
        <AnalyticsBars />
      </div>

      {/* Circuit */}

      <div className="absolute inset-0">
        <CircuitNodes />
      </div>
    </motion.div>
  );
}