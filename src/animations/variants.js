const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.18,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: .9,
      ease: [0.22,1,0.36,1],
    },
  },
};

const fadeLeft = {
  hidden: {
    opacity: 0,
    x: -100,
    scale: 1.08,
  },
  show: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: {
      duration: 1,
      ease: [0.22,1,0.36,1],
    },
  },
};