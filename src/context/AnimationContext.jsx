import { motion } from "framer-motion";
import { useAnimationStage } from "../../context/AnimationContext";

const Preloader = ({ onComplete }) => {
  const { setStage } = useAnimationStage();

  return (
    <motion.div
      initial={{ y: 0 }}
      animate={{ y: "-100%" }}
      transition={{
        delay: 0.5,
        duration: 0.8,
        ease: "easeInOut",
      }}
      onAnimationComplete={() => {
        setStage("hero");
        onComplete();
      }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#0B0F13]"
    >
      <h1 className="text-6xl font-bold tracking-[10px] text-white">
        KREUPAS
      </h1>
    </motion.div>
  );
};

export default Preloader;