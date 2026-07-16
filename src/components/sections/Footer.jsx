import { Link } from "react-router-dom";
import { Mail, MapPin, Phone } from "lucide-react";

const Footer = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0d1114] px-5 py-24 text-center text-white md:px-10 md:py-36">
        <img
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=85"
          alt="Modern architectural home exterior"
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-[#0d1114]/80" />
        <div className="relative mx-auto max-w-3xl">
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[.16em] text-[#d4a76a]">Let's Build Together</p>
          <h2 className="font-serif text-[clamp(2rem,5vw,3.8rem)] font-extrabold leading-[1.12]">
            Ready to Build Your Dream Home?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/65">
            Let's discuss your vision with 35+ years of practical expertise, clarity, and care at every step.
          </p>
          <Link
            to="/contact"
            className="mt-9 inline-flex bg-[#f4f0e8] px-8 py-4 text-sm font-bold uppercase tracking-[.04em] text-[#0d1114] transition hover:bg-[#d4a76a] hover:text-white"
          >
            Contact Us
          </Link>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#0d1114] text-[#f4f0e8]">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-16 md:grid-cols-2 md:px-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="font-serif text-2xl font-bold">Kreupas Construction</div>
            <p className="mt-4 max-w-sm text-sm leading-7 text-[#f4f0e8]/60">
              Building strong, beautiful, and thoughtfully crafted spaces with honesty and care since 1991.
            </p>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[.16em] text-[#d4a76a]">Quick Links</h4>
            <div className="space-y-3 text-sm text-[#f4f0e8]/65">
              <Link className="block hover:text-white" to="/">Home</Link>
              <Link className="block hover:text-white" to="/#about">About Us</Link>
              <Link className="block hover:text-white" to="/#services">Services</Link>
              <Link className="block hover:text-white" to="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[.16em] text-[#d4a76a]">Services</h4>
            <div className="space-y-3 text-sm text-[#f4f0e8]/65">
              <a className="block hover:text-white" href="/#services">Building Planning</a>
              <a className="block hover:text-white" href="/#services">Interior Design</a>
              <a className="block hover:text-white" href="/#services">Renovation</a>
              <a className="block hover:text-white" href="/#services">Real Estate</a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-xs font-extrabold uppercase tracking-[.16em] text-[#d4a76a]">Contact Info</h4>
            <div className="space-y-4 text-sm leading-6 text-[#f4f0e8]/65">
              <p className="flex gap-3"><MapPin className="mt-1 h-4 w-4 shrink-0" /> Maliyekkal Building, Thykoodam, Ernakulam, Kerala</p>
              <a className="flex gap-3 text-[#d4a76a]" href="tel:+919388427373"><Phone className="mt-1 h-4 w-4 shrink-0" /> +91 9388427373</a>
              <a className="flex gap-3 text-[#d4a76a]" href="mailto:kreupas@gmail.com"><Mail className="mt-1 h-4 w-4 shrink-0" /> kreupas@gmail.com</a>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4 border-t border-white/10 px-5 py-6 text-sm text-[#f4f0e8]/45 md:flex-row md:items-center md:justify-between md:px-10">
          <span>Copyright 2026 Kreupas Construction. All rights reserved.</span>
          <div className="flex gap-5">
            <a href="https://www.facebook.com/share/14dFWPBG1wP/" className="hover:text-white">Facebook</a>
            <a href="https://www.instagram.com/kre_upasconstruction?igsh=MXd5MnB6ZDlqZjZ0dw==" className="hover:text-white">Instagram</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
