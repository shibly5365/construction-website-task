import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { Award, Clock3, Gem, Handshake } from "lucide-react";

const features = [
  {
    number: "01",
    title: "35+ Years Experience",
    desc: "Craftsmanship refined through decades of architectural excellence.",
    Icon: Award,
  },
  {
    number: "02",
    title: "Premium Quality",
    desc: "Only the finest materials and engineering precision.",
    Icon: Gem,
  },
  {
    number: "03",
    title: "On-Time Delivery",
    desc: "Transparent planning and disciplined execution from start to finish.",
    Icon: Clock3,
  },
  {
    number: "04",
    title: "Client First",
    desc: "Every project is shaped around your vision, budget, and daily life.",
    Icon: Handshake,
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const safeProgress = Math.min(0.999, Math.max(0, latest));
    const nextIndex = Math.floor(safeProgress * features.length);
    setActiveIndex(nextIndex);
  });

  return (
    <section ref={sectionRef} id="services" className="relative h-[760vh] bg-[#f6f2eb]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e7ded0_0.8px,transparent_1px)] bg-[length:38px_38px] opacity-45" />
        <div className="absolute -left-[8vw] bottom-[-3vh] text-[30vw] font-black leading-none tracking-[-0.1em] text-[#e8e0d4]/70">
          WHY
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[1440px] items-center gap-10 px-5 md:px-10 lg:grid-cols-[0.78fr_1.22fr]">
          <div className="max-w-md">
            <p className="mb-5 text-xs font-extrabold uppercase tracking-[.24em] text-[#b78657]">Our Difference</p>
            <h2 className="font-serif text-[clamp(2.6rem,6vw,5.7rem)] font-extrabold leading-[.95] tracking-tight text-[#181512]">
              Built On
              <br />
              Trust
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#4a4035]">
              Scroll through the four principles that guide every home, renovation, and interior we build.
            </p>

            <div className="mt-8 flex gap-2">
              {features.map((feature, index) => (
                <span
                  key={feature.number}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === activeIndex ? "w-12 bg-[#b78657]" : "w-5 bg-[#d8cfc1]"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="relative h-[560px] min-h-[520px] [perspective:1400px] md:h-[680px]">
            <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b78657]/15 md:h-[560px] md:w-[560px]" />
            <div className="absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#b78657]/10 md:h-[360px] md:w-[360px]" />

            <AnimatePresence mode="wait">
              <OrbitCard key={features[activeIndex].number} feature={features[activeIndex]} />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

const OrbitCard = ({ feature }) => {
  const Icon = feature.Icon;

  return (
    <motion.article
      className="absolute left-1/2 top-1/2 w-[min(86vw,680px)] origin-center rounded-[2rem] border border-white bg-white/95 p-8 shadow-[0_24px_80px_rgba(24,21,18,.16)] md:rounded-[2.4rem] md:p-12"
      initial={{
        x: "-50%",
        y: "-92%",
        z: -210,
        rotateX: -18,
        scale: 0.82,
        opacity: 0,
        filter: "blur(5px)",
      }}
      animate={{
        x: "-50%",
        y: "-50%",
        z: 0,
        rotateX: 0,
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
      }}
      exit={{
        x: "-50%",
        y: "18%",
        z: -230,
        rotateX: 20,
        scale: 0.78,
        opacity: 0,
        filter: "blur(6px)",
      }}
      transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <div className="mb-10 flex items-start justify-between gap-8">
        <span className="text-7xl font-extrabold leading-none tracking-tight text-[#e8e0d4] md:text-8xl">
          {feature.number}
        </span>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-[#b78657]/25 text-[#b78657] md:h-14 md:w-14">
          <Icon size={22} strokeWidth={1.7} />
        </span>
      </div>

      <h3 className="font-serif text-[clamp(2rem,4vw,3.6rem)] font-extrabold leading-[1.02] tracking-tight text-[#181512]">
        {feature.title}
      </h3>
      <p className="mt-5 max-w-xl text-lg leading-8 text-[#4a4035] md:text-xl">{feature.desc}</p>
    </motion.article>
  );
};

export default WhyChooseUs;
