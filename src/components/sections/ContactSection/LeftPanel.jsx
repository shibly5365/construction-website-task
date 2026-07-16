import { AnimatePresence, motion } from "framer-motion";

export default function LeftPanel({ activeService }) {
  return (
    <div className="relative h-[42vh] min-h-[320px] overflow-hidden bg-[#0d1114] lg:sticky lg:top-0 lg:h-screen">

      {/* Image */}

      <AnimatePresence mode="wait">
        <motion.img
          key={activeService.image}
          src={activeService.image}
          alt={activeService.title}
          className="absolute inset-0 h-full w-full object-cover"
          initial={{
            opacity: 0,
            scale: 1.15,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            scale: 1.08,
          }}
          transition={{
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </AnimatePresence>

      <motion.div
        initial={{
          x: "0%",
        }}
        animate={{
          x: "100%",
        }}
        transition={{
          delay: 0.2,
          duration: 1.2,
          ease: [0.83, 0, 0.17, 1],
        }}
        className="absolute inset-0 z-20 bg-[#f4f0e8]"
      />

      <div className="absolute inset-0 bg-black/35" />

      <AnimatePresence mode="wait">
        <motion.div
          key={activeService.heading}
          className="absolute bottom-8 left-6 right-6 md:bottom-12 md:left-10 lg:bottom-16 lg:left-12"
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 30,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <h2 className="font-serif text-3xl font-bold text-[#d4a76a] md:text-5xl">
            {activeService.heading}
          </h2>

          <p className="mt-4 max-w-md text-base leading-7 text-white/80 md:text-lg">
            {activeService.description}
          </p>
        </motion.div>
      </AnimatePresence>

    </div>
  );
}
