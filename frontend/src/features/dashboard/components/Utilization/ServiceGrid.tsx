import { motion } from "framer-motion";
import {
  Cloud,
  Database,
 HardDrive,
  Shield,
  Network,
  Boxes,
} from "lucide-react";

interface Props {
  metrics: {
    cpu: number;
    memory: number;
    network: number;
    disk: number;
    aiConfidence: number;
  };
}

export default function ServiceGrid({
  metrics,
}: Props) {
  const services = [
    {
      title: "AWS",
      icon: Cloud,
      value: Math.round(metrics.cpu * 100),
      color: "cyan",
    },
    {
      title: "Azure",
      icon: Cloud,
      value: Math.round(metrics.memory * 100),
      color: "blue",
    },
    {
      title: "GCP",
      icon: Cloud,
      value: Math.round(metrics.network * 100),
      color: "emerald",
    },
    {
      title: "Database",
      icon: Database,
      value: Math.round(metrics.disk * 100),
      color: "violet",
    },
    {
      title: "Storage",
      icon: HardDrive,
      value: Math.round(metrics.disk * 100),
      color: "cyan",
    },
    {
      title: "Network",
      icon: Network,
      value: Math.round(metrics.network * 100),
      color: "blue",
    },
    {
      title: "Security",
      icon: Shield,
      value: Math.round(metrics.aiConfidence * 100),
      color: "emerald",
    },
    {
      title: "Kubernetes",
      icon: Boxes,
      value: Math.round(metrics.memory * 100),
      color: "violet",
    },
  ];

  return (
    <div className="mt-7 grid grid-cols-4 gap-4 content-start">

      {services.map((service) => {

        const Icon = service.icon;

        return (

          <motion.div
            key={service.title}
            whileHover={{
              y: -4,
              scale: 1.02,
            }}
            className="
              w-full min-h-[145px]
              rounded-2xl
              border
              border-white/10
              bg-white/5
              p-5
              backdrop-blur-xl
            "
          >

            <div className="flex items-center justify-between">

              <div
                className="
                  flex
                  h-11
                  w-11
                  items-center
                  justify-center
                  rounded-xl
                  bg-white/10
                "
              >
                <Icon
                  size={22}
                  className="text-cyan-300"
                />
              </div>

              <div
                className={`
                  rounded-full
                  px-2
                  py-1
                  text-[10px]
                  font-semibold
                  uppercase
                  ${
                    service.value > 75
                      ? "bg-red-500/20 text-red-300"
                      : service.value > 50
                      ? "bg-yellow-500/20 text-yellow-300"
                      : "bg-emerald-500/20 text-emerald-300"
                  }
                `}
              >
                Healthy
              </div>

            </div>

            <div className="mt-5 text-white font-semibold">
              {service.title}
            </div>

            <div className="mt-1 text-3xl font-bold text-cyan-300">
              {service.value}%
            </div>

            <div className="mt-4 h-2 rounded-full bg-white/10 overflow-hidden">

              <motion.div
                initial={{
                  width: 0,
                }}
                animate={{
                  width: `${service.value}%`,
                }}
                transition={{
                  duration: 1,
                }}
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-cyan-400
                  to-violet-500
                "
              />

            </div>

          </motion.div>

        );

      })}

    </div>
  );
}