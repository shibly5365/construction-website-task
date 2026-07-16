import { motion } from "framer-motion";

const Preloader = () => {
  return (
    <motion.div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0B0F13]">
      <motion.h1
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 1 }}
        className="text-6xl font-bold tracking-[10px] text-white"
      >
        KREUPAS
      </motion.h1>
    </motion.div>
  );
};

export default Preloader;
