import { motion } from "framer-motion";

export default function ContactBanner() {
  return (
    <section className="relative flex min-h-[48vh] w-full items-center overflow-hidden bg-[#0d1114] px-5 pb-12 pt-28 text-white md:px-10">

      {/* Background */}

      <motion.img
        src="/contact-banner.jpg"
        alt="Modern interior lounge"
        initial={{
          scale: 1.3,
          opacity: 1,
        }}
        whileInView={{
          scale: 1,
        }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{
          duration: 3,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 h-full w-full object-cover opacity-45"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#0d1114]/30 to-[#0d1114]/85" />
      <div className="relative z-10 mx-auto w-full max-w-[1080px]">
        <motion.div
          initial={{
            x: 80,
            opacity: 0,
          }}
          whileInView={{
            x: 0,
            opacity: 1,
          }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{
            duration: 0.8,
            delay: 0.4,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mb-5 flex items-center gap-3 overflow-hidden"
        >
          <span className="h-px w-9 bg-[#d4a76a]" />

          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#d4a76a]">
            GET IN TOUCH
          </p>
        </motion.div>

        <div className="overflow-hidden">
          <motion.h2
            initial={{
              y: "120%",
            }}
            whileInView={{
              y: "0%",
            }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{
              duration: 1.2,
              delay: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-4xl font-serif text-[clamp(2.3rem,6vw,5rem)] font-extrabold leading-[1.08] text-white"
          >
            Contact Us
          </motion.h2>
        </div>

        <p className="mt-5 max-w-xl text-base leading-8 text-white/65 md:text-lg">
          We'd love to hear from you. Let's discuss your dream space - free consultation included.
        </p>

      </div>

    </section>
  );
}
