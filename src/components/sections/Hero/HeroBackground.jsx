import { motion } from "framer-motion";

const HeroBackground = ({ startAnimation }) => {
  return (
    <>
      {/* Soft focus base image */}
      <motion.img
        src="/hero.webp"
        alt="Kreupas Construction background"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{
          scale: 1.36,
          filter: "blur(28px)",
          opacity: 1,
        }}
        animate={
          startAnimation
            ? {
                scale: 1.08,
                filter: "blur(12px)",
                opacity: 0.28,
              }
            : {
                scale: 1.36,
                filter: "blur(28px)",
                opacity: 1,
              }
        }
        transition={{
          duration: 3.4,
          ease: [0.19, 1, 0.22, 1],
        }}
      />

      {/* Focus reveal image */}
      <motion.img
        src="/hero.webp"
        alt="Modern construction project"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{
          scale: 1.34,
          filter: "blur(24px) saturate(.82) contrast(1)",
          opacity: 0.16,
        }}
        animate={
          startAnimation
            ? {
                scale: 1,
                filter: "blur(0px) saturate(.95) contrast(1.06)",
                opacity: 1,
              }
            : {
                scale: 1.34,
                filter: "blur(24px) saturate(.82) contrast(1)",
                opacity: 0.16,
              }
        }
        transition={{
          duration: 3.8,
          ease: [0.19, 1, 0.22, 1],
        }}
      />

      {/* Warm cinematic wash while the image focuses */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_48%_42%,rgba(212,167,106,.24),transparent_38%),linear-gradient(90deg,rgba(13,17,20,.72),rgba(13,17,20,.2)_48%,rgba(13,17,20,.48))]"
        initial={{ opacity: 0.95 }}
        animate={{ opacity: startAnimation ? 0.48 : 0.95 }}
        transition={{ duration: 3.4, ease: "easeOut" }}
      />

      {/* Dark Overlay */}
      <motion.div
        className="absolute inset-0 bg-black"
        initial={{ opacity: 0.64 }}
        animate={{
          opacity: startAnimation ? 0.16 : 0.64,
        }}
        transition={{
          duration: 3.4,
          ease: "easeOut",
        }}
      />

      {/* Left Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-transparent to-black/20" />

      {/* Bottom Gradient */}
      <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />

      {/* Top Gradient */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/30 to-transparent" />

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 45%, rgba(0,0,0,.32) 100%)",
        }}
      />
    </>
  );
};

export default HeroBackground;
