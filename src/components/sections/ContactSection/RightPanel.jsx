import { motion } from "framer-motion";
import { services } from "../../../data/services";
import ServiceCard from "./ServiceCard";
import FormSection from "./FormSection";

export default function RightPanel({
  activeService,
  setActiveService,
}) {
  return (
    <div className="bg-[#f4f0e8]">

      <div className="mx-auto w-full max-w-[860px] px-5 py-16 md:px-10 lg:px-16 lg:py-24">

        {/* Small Heading */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="text-xs font-extrabold uppercase tracking-[.16em] text-[#9c6248]"
        >
          START YOUR JOURNEY
        </motion.p>

        {/* Title */}

        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          className="mt-4 font-serif text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.12] text-[#171512]"
        >
          Let's Design Your Legacy
        </motion.h1>

        {/* -------------------------------- */}

        <div className="mt-12">

          <p className="text-sm font-extrabold tracking-[.15em] text-[#d4a76a]">
            01
          </p>

          <h3 className="mt-3 text-base font-bold text-[#171512]">
            Select the service you wish to commission:
          </h3>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">

            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                activeService={activeService}
                setActiveService={setActiveService}
              />
            ))}

          </div>

        </div>

        {/* -------------------------------- */}

        <div className="mt-14">

          <p className="text-sm font-extrabold tracking-[.15em] text-[#d4a76a]">
            02
          </p>

          <h3 className="mt-3 text-base font-bold">
            Tell us about your project brief:
          </h3>

          <FormSection />

        </div>

      </div>

    </div>
  );
}
