import Navbar from "../components/layout/Navbar";
import ContactSection from "../components/sections/ContactSection";
import ContactBanner from "../components/sections/ContactSection/ContactBanner";
import Footer from "../components/sections/Footer";

const Contact = ({ startAnimation, playPreloader }) => {
  return (
    <>
      <Navbar startAnimation={startAnimation} playPreloader={playPreloader} />

      <ContactBanner />
      <ContactSection />

      <Footer />
    </>
  );
};

export default Contact;
