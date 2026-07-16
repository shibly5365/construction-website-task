import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <section id="about" className="bg-[#f4f0e8] px-5 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-[360px] overflow-hidden md:min-h-[520px]"
        >
          <img src="/about.webp" alt="Completed home project" className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
          <div className="absolute bottom-6 right-6 bg-[#9c6248] px-7 py-5 text-center text-white">
            <strong className="block font-serif text-4xl leading-none">35+</strong>
            <span className="text-xs font-bold uppercase tracking-[.12em] text-white/85">Years</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[.16em] text-[#9c6248]">About Us</p>
          <h2 className="max-w-xl font-serif text-[clamp(2rem,4vw,3.5rem)] font-extrabold leading-[1.12] text-[#171512]">
            Building Homes with Honesty, Care & Precision
          </h2>
          <div className="mt-6 max-w-2xl space-y-5 text-base leading-8 text-[#171512]/65">
            <p>
              At Hawai Transportation Company, we are committed to providing reliable, safe, and efficient transportation services across the beautiful islands of Hawai’i. Whether you are a resident, a visitor, or a business looking for transportation solutions, we have got you covered.
            </p>
          </div>
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center gap-3 bg-[#171512] px-8 py-4 text-sm font-bold uppercase tracking-[.04em] text-[#f4f0e8] transition hover:bg-[#9c6248]"
          >
            Know More
            <span aria-hidden="true">-&gt;</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
