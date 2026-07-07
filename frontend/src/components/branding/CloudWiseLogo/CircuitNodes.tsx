import { motion } from "framer-motion";

const nodes = [
  [28, 34],
  [92, 32],
  [22, 82],
  [98, 78],
];

export default function CircuitNodes() {
  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      className="absolute inset-0"
    >
      {nodes.map(([x, y], index) => (
        <motion.circle
          key={index}
          cx={x}
          cy={y}
          r="3.5"
          fill="#8B5CF6"
          animate={{
            opacity: [0.4, 1, 0.4],
            scale: [1, 1.4, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
            delay: index * 0.4,
          }}
        />
      ))}

      <line
        x1="28"
        y1="34"
        x2="46"
        y2="48"
        stroke="#8B5CF6"
        strokeOpacity="0.4"
      />

      <line
        x1="92"
        y1="32"
        x2="76"
        y2="46"
        stroke="#8B5CF6"
        strokeOpacity="0.4"
      />

      <line
        x1="22"
        y1="82"
        x2="45"
        y2="70"
        stroke="#8B5CF6"
        strokeOpacity="0.4"
      />

      <line
        x1="98"
        y1="78"
        x2="77"
        y2="67"
        stroke="#8B5CF6"
        strokeOpacity="0.4"
      />
    </svg>
  );
}