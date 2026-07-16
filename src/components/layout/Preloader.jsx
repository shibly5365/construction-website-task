import { useEffect } from "react";
import { motion } from "framer-motion";

const Preloader = ({ onComplete }) => {
  useEffect(() => {
    const timer = window.setTimeout(() => {
      onComplete?.();
    }, 900);

    return () => window.clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0d1114]"
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{ delay: 0.65, duration: 0.55, ease: [0.85, 0, 0.15, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="text-center"
      >
        <div className="font-serif text-4xl font-extrabold uppercase tracking-[.18em] text-white md:text-6xl">
          Kreupas
        </div>
        <div className="mt-3 text-xs font-bold uppercase tracking-[.35em] text-[#d4a76a]">
          Construction
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Preloader;
