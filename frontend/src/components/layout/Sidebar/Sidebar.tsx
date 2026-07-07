import { motion } from "framer-motion";

import SidebarLogo from "./SidebarLogo";
import SidebarNavigation from "./SidebarNavigation";
import SidebarStatus from "./SidebarStatus";
import SidebarFooter from "./SidebarFooter";

export default function Sidebar() {
  return (
    <motion.aside
      initial={{
        x: -50,
        opacity: 0,
      }}
      animate={{
        x: 0,
        opacity: 1,
      }}
      transition={{
        duration: 0.6,
      }}
      className="
        relative
        m-5
        flex
        h-[calc(100vh-40px)]
        w-[280px]
        flex-col
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-[rgba(15,23,42,0.78)]
        backdrop-blur-3xl
        shadow-2xl
      "
    >

      {/* Background Glow */}

      <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-indigo-500/20 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-56 w-56 rounded-full bg-cyan-500/15 blur-[120px]" />

      <div className="relative z-10 flex h-full flex-col">

        <SidebarLogo />

        <SidebarNavigation />

        <SidebarStatus />

        <div className="flex-1" />

        <SidebarFooter />

      </div>

    </motion.aside>
  );
}