import { motion } from "framer-motion";
import {
  Compass,
  Sofa,
  Hammer,
  House,
} from "lucide-react";

const icons = {
  Planning: Compass,
  Interiors: Sofa,
  Renovation: Hammer,
  "Real Estate": House,
};

export default function ServiceCard({
  service,
  activeService,
  setActiveService,
}) {
  const Icon = icons[service.title];

  const active = activeService.id === service.id;

  return (
    <motion.button
      whileHover={{
        y: -6,
      }}
      whileTap={{
        scale: .98,
      }}
      onClick={() => setActiveService(service)}
      className={`h-[112px] rounded border transition-all duration-300 md:h-[128px]

      ${
        active
          ? "bg-[#0d1114] text-white border-[#0d1114] shadow-[0_12px_30px_rgba(13,17,20,.15)]"
          : "bg-white/60 border-[#171512]/10"
      }
      `}
    >
      <div className="flex h-full flex-col items-center justify-center">

        <Icon
          size={30}
          strokeWidth={1.5}
          className={active ? "text-white" : "text-[#A97A4F]"}
        />

        <p
          className={`mt-4 text-[11px] uppercase tracking-[.05em] font-bold ${
            active ? "text-white" : "text-black"
          }`}
        >
          {service.title}
        </p>

      </div>
    </motion.button>
  );
}
