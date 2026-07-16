import { useEffect, useState } from "react";
import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroStats from "./HeroStats";

const Hero = () => {
  const [startAnimation, setStartAnimation] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const replayHeroFocus = () => {
    setStartAnimation(false);

    window.setTimeout(() => {
      setStartAnimation(true);
    }, 80);
  };

  // Play hero animation every time this page mounts
  useEffect(() => {
    replayHeroFocus();

    window.addEventListener("replayHeroFocus", replayHeroFocus);

    return () => {
      window.removeEventListener("replayHeroFocus", replayHeroFocus);
    };
  }, []);

  // Show stats after scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 120) {
        setShowStats(true);
        window.removeEventListener("scroll", handleScroll);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="relative h-screen min-h-[750px] overflow-hidden bg-black">
      {/* Background */}
      <HeroBackground startAnimation={startAnimation} />

      {/* Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/55 via-black/35 to-black/70" />

      {/* Hero Content */}
      <div className="relative z-20 h-full">
        <HeroContent startAnimation={startAnimation} />
      </div>

      {/* Stats */}
      {showStats && (
        <div className="absolute bottom-8 left-1/2 z-30 w-[92%] max-w-7xl -translate-x-1/2">
          <HeroStats />
        </div>
      )}
    </section>
  );
};

export default Hero;
