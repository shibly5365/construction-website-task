import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = ({ startAnimation, playPreloader }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const links = [
    { label: "Home", section: "top" },
    { label: "About Us", section: "about" },
    { label: "Operations", section: "operations" },
    { label: "Services", section: "services" },
    { label: "Contact", path: "/contact" },
  ];

  const scrollToSection = (section) => {
    setOpen(false);

    const scroll = () => {
      if (section === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        window.setTimeout(() => {
          window.dispatchEvent(new Event("replayHeroFocus"));
        }, 260);
        return;
      }

      const target = document.getElementById(section);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    playPreloader?.();

    if (location.pathname !== "/") {
      window.setTimeout(() => {
        navigate("/");
        window.setTimeout(scroll, 160);
      }, 420);
      return;
    }

    window.setTimeout(scroll, 420);
  };

  const handleNavClick = (link) => {
    if (link.path) {
      setOpen(false);
      playPreloader?.();
      window.setTimeout(() => {
        navigate(link.path);
        window.setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 80);
      }, 420);
      return;
    }

    scrollToSection(link.section);
  };

  return (
    <motion.header
      initial={{
        y: -80,
        opacity: 0,
      }}
      animate={
        startAnimation
          ? {
            y: 0,
            opacity: 1,
          }
          : {
            y: -80,
            opacity: 0,
          }
      }
      transition={{
        delay: 2,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="fixed left-0 top-0 z-50 w-full bg-[#0d1114] shadow-[0_4px_30px_rgba(0,0,0,.35)]"
    >
      <div className="mx-auto flex h-[74px] w-[92%] max-w-[1440px] items-center justify-between">
        <Link
          to="/"
          onClick={(event) => {
            event.preventDefault();
            scrollToSection("top");
          }}
          className="relative z-[60] inline-flex items-center"
          aria-label="LBT Integrated Builders and Transportations"
        >
          <img
            src="/lbt-logo.svg"
            alt="LBT Integrated Builders and Transportations"
            className="h-12 w-auto max-w-[180px] object-contain md:h-14 md:max-w-[220px]"
          />
        </Link>

        <nav className="hidden items-center gap-1 text-sm font-semibold text-white/80 lg:flex">
          {links.map((link) => (
            <button
              type="button"
              key={link.label}
              onClick={() => handleNavClick(link)}
              className="rounded-full px-4 py-2 transition hover:bg-white/10 hover:text-white xl:px-5"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <Link
          to="/contact"
          className="hidden rounded-full bg-gradient-to-br from-[#d4a76a] to-[#9c6248] px-7 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(156,98,72,.28)] transition hover:-translate-y-0.5 lg:inline-flex"
        >
          Start a Project
        </Link>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="relative z-[60] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded border border-white/25 lg:hidden"
        >
          <span className={`h-0.5 w-5 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 bg-black px-8 pb-10 pt-28 lg:hidden">
          <nav className="flex h-full flex-col justify-center gap-5">
            {links.map((link) => (
              <button
                type="button"
                key={link.label}
                onClick={() => handleNavClick(link)}
                className="text-left font-serif text-4xl font-bold uppercase text-white transition hover:text-[#d4a76a]"
              >
                {link.label}
              </button>
            ))}
          </nav>
          <div className="absolute bottom-10 left-8 right-8 border-t border-white/10 pt-6 text-sm text-white/70">
            <p className="font-bold uppercase tracking-[.16em] text-white/40">Inquiries</p>
            <a href="tel:+919388427373" className="mt-2 block text-white">+91 9388427373</a>
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;
