import { motion } from "framer-motion";
import CloudWiseLogo from "../../branding/CloudWiseLogo";

export default function SidebarLogo() {
  return (
    <div className="relative flex items-center gap-5 px-6 py-8">

      {/* Ambient Background Glow */}

      <motion.div
        animate={{
          opacity: [0.25, 0.45, 0.25],
          scale: [1, 1.08, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-3
          top-4
          h-24
          w-24
          rounded-full
          bg-indigo-500/20
          blur-3xl
        "
      />

      {/* Animated CloudWise Logo */}

      <motion.div
        whileHover={{
          rotate: 5,
          scale: 1.08,
        }}
        transition={{
          duration: 0.3,
        }}
        className="relative z-10"
      >
        <CloudWiseLogo size={64} />
      </motion.div>

      {/* Brand Name */}

      <div className="relative z-10">

        <motion.h1
          initial={{
            opacity: 0,
            y: 8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className="
            text-2xl
            font-bold
            tracking-tight
            text-white
          "
        >
          CloudWise
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 8,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.15,
            duration: 0.6,
          }}
          className="
            mt-1
            text-sm
            font-medium
            tracking-wide
            text-slate-400
          "
        >
          AI Cost Intelligence
        </motion.p>

      </div>

    </div>
  );
}