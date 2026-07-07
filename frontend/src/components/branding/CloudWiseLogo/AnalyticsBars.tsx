import { motion } from "framer-motion";

export default function AnalyticsBars() {
  const bars = [
    {
      x: 46,
      y: 60,
      h: 20,
    },
    {
      x: 58,
      y: 50,
      h: 30,
    },
    {
      x: 70,
      y: 42,
      h: 38,
    },
  ];

  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      className="absolute inset-0"
    >
      {bars.map((bar, index) => (
        <motion.rect
          key={index}
          x={bar.x}
          y={bar.y}
          width="7"
          rx="3"
          fill="#22D3EE"
          initial={{
            height: bar.h * 0.5,
          }}
          animate={{
            height: [bar.h * 0.75, bar.h, bar.h * 0.75],
          }}
          transition={{
            repeat: Infinity,
            duration: 2.5,
            delay: index * 0.3,
          }}
        />
      ))}
    </svg>
  );
}