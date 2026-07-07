import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface Props {
  icon: LucideIcon;
  title: string;
  path: string;
}

export default function SidebarItem({
  icon: Icon,
  title,
  path,
}: Props) {
  return (
    <NavLink to={path}>
      {({ isActive }) => (
        <motion.div
          whileHover={{
            x: 5,
            scale: 1.02,
          }}
          whileTap={{
            scale: 0.97,
          }}
          className={`
            flex
            items-center
            gap-4
            rounded-xl
            px-4
            py-3
            cursor-pointer
            transition-all
            duration-300
            ${
              isActive
                ? "border border-indigo-500/30 bg-indigo-600/20 shadow-lg shadow-indigo-500/20"
                : "hover:bg-white/5"
            }
          `}
        >
          <Icon
            size={20}
            className={
              isActive
                ? "text-indigo-400"
                : "text-slate-400"
            }
          />

          <span
            className={
              isActive
                ? "font-medium text-white"
                : "text-slate-400"
            }
          >
            {title}
          </span>
        </motion.div>
      )}
    </NavLink>
  );
}