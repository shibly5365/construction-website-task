import Navbar from "../components/layout/Navbar";
import Hero from "../components/sections/hero/Hero";
import ServiceMarquee from "../components/sections/ServiceMarquee";
import About from "../components/sections/About";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Footer from "../components/sections/Footer";

const Home = ({ startAnimation, playPreloader }) => {
  return (
    <>
      <Navbar startAnimation={startAnimation} playPreloader={playPreloader} />
      <Hero />
      <ServiceMarquee />
      <About />
      <WhyChooseUs />
      <Footer />
    </>
  );
};

export default Home;
