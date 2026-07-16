export const containerVariants = {
  hidden: {},

  show: {
    transition: {
      delayChildren: 2,
      staggerChildren: 0.18,
    },
  },
};

export const itemVariants = {
  hidden: {
    opacity: 0,
    y: 50,
    filter: "blur(8px)",
  },

  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",

    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};