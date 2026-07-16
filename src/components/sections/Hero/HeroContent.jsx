import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const slides = [
    {
        id: 1,
        side: "left",
        subtitle: "WELCOME TO KREUPAS CONSTRUCTION",
        title: ["Building", "Timeless", "Spaces"],
        highlight: 1,
        description:
            "Premium residential and commercial construction with exceptional craftsmanship and timeless architecture.",
        primary: "Explore Projects",
        secondary: "Contact Us",
    },
    {
        id: 2,
        side: "right",
        subtitle: "35+ YEARS OF EXCELLENCE",
        title: ["Your Vision,", "Our Craft.", "Delivered"],
        highlight: 2,
        description:
            "Creating luxury homes, commercial spaces and interiors with precision, innovation and trusted workmanship across Kerala.",
        primary: "Our Services",
        secondary: "Get Quote",
    },
];

const HeroSlide = ({ slide }) => {
    return (
        <motion.div
            initial={{
                opacity: 0,
                x: slide.side === "left" ? -120 : 120,
            }}
            animate={{
                opacity: 1,
                x: 0,
            }}
            exit={{
                opacity: 0,
                x: slide.side === "left" ? -120 : 120,
            }}
            transition={{
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
            }}
            className={`absolute top-1/2 -translate-y-1/2 flex items-center ${slide.side === "left"
                ? "left-0"
                : "right-0 flex-row-reverse"
                }`}
        >
            {/* Gold Line */}

            <motion.div
                initial={{ height: 0 }}
                animate={{ height: 260 }}
                transition={{
                    delay: 0.4,
                    duration: 0.8,
                }}
                className="hidden lg:block w-[4px] rounded-full bg-[#D9B26F]"
            />

            <div
                className={`px-8 max-w-3xl ${slide.side === "right"
                    ? "text-right"
                    : "text-left"
                    }`}
            >
                {/* Subtitle */}

                <motion.p
                    initial={{ opacity: 0, y: 25 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="uppercase tracking-[6px] text-sm text-[#D9B26F] font-semibold"
                >
                    {slide.subtitle}
                </motion.p>

                {/* Heading */}

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.45 }}
                    className="mt-6 text-white font-black leading-[0.92]
          text-6xl
          md:text-7xl
          xl:text-[92px]"
                >
                    <div>{slide.title[0]}</div>

                    <div
                        className={
                            slide.highlight === 1
                                ? "text-[#D9B26F]"
                                : "text-white"
                        }
                    >
                        {slide.title[1]}
                    </div>

                    <div
                        className={
                            slide.highlight === 2
                                ? "text-[#D9B26F]"
                                : "text-white"
                        }
                    >
                        {slide.title[2]}
                    </div>
                </motion.h1>

                {/* Description */}

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 max-w-xl text-lg leading-9 text-white/80"
                >
                    {slide.description}
                </motion.p>

                {/* Buttons */}

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.75 }}
                    className={`mt-10 flex gap-5 ${slide.side === "right"
                        ? "justify-end"
                        : "justify-start"
                        }`}
                >
                    <button
                        className="
            rounded-full
            bg-[#D9B26F]
            px-10
            py-4
            font-semibold
            text-black
            transition-all
            duration-500
            hover:scale-105
            hover:shadow-[0_10px_40px_rgba(217,178,111,.4)]
          "
                    >
                        {slide.primary}
                    </button>

                    <button
                        className="
            rounded-full
            border
            border-white/20
            bg-white/5
            backdrop-blur-md
            px-10
            py-4
            font-semibold
            text-white
            transition-all
            duration-500
            hover:bg-white
            hover:text-black
          "
                    >
                        {slide.secondary}
                    </button>
                </motion.div>
            </div>
        </motion.div>
    );
};

const HeroContent = ({ startAnimation }) => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        if (!startAnimation) return;

        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % slides.length);
        }, 6000); // Change slide every 6 seconds

        return () => clearInterval(timer);
    }, [startAnimation]);

    return (
        <motion.div
            className="absolute inset-0 z-20"
            initial={{
                opacity: 0,
            }}
            animate={{
                opacity: startAnimation ? 1 : 0,
            }}
            transition={{
                delay: 2.2,
                duration: 0.8,
            }}
        >
            <div className="relative mx-auto flex h-full w-[92%] max-w-7xl items-center">
                <AnimatePresence mode="wait">
                    <HeroSlide
                        key={slides[current].id}
                        slide={slides[current]}
                    />
                </AnimatePresence>
            </div>



        </motion.div>
    );
};

export default HeroContent;
