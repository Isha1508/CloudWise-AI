import { motion } from "framer-motion";
import {
  Activity,
  ChevronDown,
} from "lucide-react";

import NavbarSearch from "./NavbarSearch";
import NavbarActions from "./NavbarActions";
import NavbarProfile from "./NavbarProfile";

export default function Navbar() {
  return (
    <motion.header
      initial={{
        opacity: 0,
        y: -24,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: .55,
      }}
      className="
        relative
        z-30
        mx-6
        mt-6
      "
    >
      <div
        className="
          relative
          overflow-hidden
          rounded-[30px]
          border
          border-white/10
          bg-gradient-to-br
          from-[#111827]/90
          via-[#0F172A]/85
          to-[#111827]/90
          backdrop-blur-3xl
          shadow-[0_18px_50px_rgba(0,0,0,.45)]
        "
      >
        {/* Background */}

        <div className="absolute inset-0">

          <div className="absolute -left-20 top-0 h-52 w-52 rounded-full bg-cyan-500/8 blur-[120px]" />

          <div className="absolute right-0 top-0 h-44 w-44 rounded-full bg-violet-500/8 blur-[100px]" />

        </div>

        <div
          className="
            relative
            z-10
            flex
            h-[78px]
            items-center
            justify-between
            px-8
          "
        >

          {/* LEFT */}

          <div
            className="
              flex
              flex-1
              items-center
              gap-6
            "
          >

            {/* Search */}

            <div className="max-w-[520px] flex-1">

              <NavbarSearch />

            </div>

            {/* Environment */}

            <motion.div
              whileHover={{
                y: -2,
              }}
              className="
                hidden
                xl:flex
                items-center
                gap-3
                rounded-2xl
                border
                border-emerald-500/20
                bg-emerald-500/10
                px-4
                py-2.5
              "
            >

              <div className="relative">

                <div className="h-2.5 w-2.5 rounded-full bg-emerald-400" />

                <div className="absolute inset-0 animate-ping rounded-full bg-emerald-400/40" />

              </div>

              <div>

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.22em]
                    text-slate-500
                  "
                >
                  Environment
                </p>

                <div className="mt-1 flex items-center gap-2">

                  <span
                    className="
                      text-sm
                      font-semibold
                      text-emerald-300
                    "
                  >
                    Development
                  </span>

                  <ChevronDown
                    size={14}
                    className="text-slate-500"
                  />

                </div>

              </div>

            </motion.div>

            {/* Health */}

            <motion.div
              whileHover={{
                y: -2,
              }}
              className="
                hidden
                2xl:flex
                items-center
                gap-3
                rounded-2xl
                border
                border-cyan-500/20
                bg-cyan-500/10
                px-4
                py-2.5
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

                <Activity
                  size={18}
                  className="text-cyan-300"
                />

              </div>

              <div>

                <p
                  className="
                    text-[11px]
                    uppercase
                    tracking-[0.22em]
                    text-slate-500
                  "
                >
                  Health Score
                </p>

                <p
                  className="
                    mt-1
                    text-sm
                    font-semibold
                    text-white
                  "
                >
                  98.6%
                </p>

              </div>

            </motion.div>
                        {/* Spacer */}

            <div className="flex-1" />

          </div>

          {/* RIGHT */}

          <div
            className="
              ml-8
              flex
              items-center
              gap-5
            "
          >

            <NavbarActions />

            <div
              className="
                h-10
                w-px
                bg-gradient-to-b
                from-transparent
                via-white/10
                to-transparent
              "
            />

            <NavbarProfile />

          </div>

        </div>

        {/* Bottom Border Glow */}

        <div
          className="
            absolute
            inset-x-0
            bottom-0
            h-px
            bg-gradient-to-r
            from-transparent
            via-cyan-400/20
            to-transparent
          "
        />

      </div>

    </motion.header>
  );
}