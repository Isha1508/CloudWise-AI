import { motion } from "framer-motion";
import { Activity, Database, Server, Clock3 } from "lucide-react";

const services = [
  {
    icon: Server,
    title: "Backend",
    status: "Connected",
    color: "bg-emerald-400",
  },
  {
    icon: Database,
    title: "Prometheus",
    status: "Connected",
    color: "bg-cyan-400",
  },
  {
    icon: Clock3,
    title: "Scheduler",
    status: "Running",
    color: "bg-indigo-400",
  },
];

export default function SidebarStatus() {
  return (
    <div className="px-5">

      <motion.div
        whileHover={{ scale: 1.02 }}
        className="
          glass
          rounded-2xl
          p-5
          space-y-5
        "
      >
        <div className="flex items-center gap-3">

          <Activity
            className="text-indigo-400"
            size={20}
          />

          <div>

            <h3 className="font-semibold text-white">

              AI Engine

            </h3>

            <p className="text-xs text-slate-400">

              Infrastructure Monitoring

            </p>

          </div>

        </div>

        <div className="space-y-3">

          {services.map((service) => (
            <div
              key={service.title}
              className="flex items-center justify-between"
            >
              <div className="flex items-center gap-3">

                <service.icon
                  size={16}
                  className="text-slate-400"
                />

                <span className="text-sm text-slate-300">

                  {service.title}

                </span>

              </div>

              <div className="flex items-center gap-2">

                <div
                  className={`h-2 w-2 rounded-full ${service.color}`}
                />

                <span className="text-xs text-slate-400">

                  {service.status}

                </span>

              </div>

            </div>
          ))}

        </div>

      </motion.div>

    </div>
  );
}