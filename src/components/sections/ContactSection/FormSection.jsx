import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useState } from "react";

const districts = [
  "Alappuzha",
  "Ernakulam",
  "Idukki",
  "Kannur",
  "Kasaragod",
  "Kollam",
  "Kottayam",
  "Kozhikode",
  "Malappuram",
  "Palakkad",
  "Pathanamthitta",
  "Thiruvananthapuram",
  "Thrissur",
  "Wayanad",
];

export default function FormSection() {
  const [budget, setBudget] = useState(35);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="mt-10"
    >
      <div className="mb-9">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border-b border-[#171512]/15 bg-transparent pb-4 text-base outline-none transition placeholder:text-[#171512]/40 focus:border-[#d4a76a]"
        />
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <input
          type="tel"
          placeholder="Phone Number"
          className="border-b border-[#171512]/15 bg-transparent pb-4 text-base outline-none transition placeholder:text-[#171512]/40 focus:border-[#d4a76a]"
        />

        <select className="border-b border-[#171512]/15 bg-transparent pb-4 text-base outline-none transition focus:border-[#d4a76a]">
          <option value="">Select District</option>
          {districts.map((district) => (
            <option key={district}>{district}</option>
          ))}
        </select>
      </div>

      <div className="mt-9">
        <input
          type="email"
          placeholder="Email Address"
          className="w-full border-b border-[#171512]/15 bg-transparent pb-4 text-base outline-none transition placeholder:text-[#171512]/40 focus:border-[#d4a76a]"
        />
      </div>

      <div className="mt-14">
        <p className="text-sm font-extrabold tracking-[.15em] text-[#d4a76a]">03</p>
        <h3 className="mt-3 text-base font-bold">Estimated investment & timeline details:</h3>
      </div>

      <div className="mt-7 rounded border border-[#171512]/10 bg-[#171512]/[.03] p-6">
        <div className="flex items-center justify-between gap-4">
          <h4 className="text-xs font-extrabold uppercase tracking-[.08em]">Target Budget</h4>
          <span className="font-bold text-[#d4a76a]">Rs. {budget} Lakhs</span>
        </div>

        <input
          type="range"
          min="10"
          max="250"
          step="5"
          value={budget}
          onChange={(event) => setBudget(event.target.value)}
          className="mt-8 w-full accent-[#0d1114]"
        />
      </div>

      <div className="mt-10">
        <textarea
          rows={3}
          placeholder="Describe your vision (location, land size, custom needs...)"
          className="w-full resize-none border-b border-[#171512]/15 bg-transparent pb-5 text-base outline-none transition placeholder:text-[#171512]/40 focus:border-[#d4a76a]"
        />
      </div>

      <button
        type="button"
        className="mt-10 flex h-16 w-full items-center justify-center gap-4 rounded bg-[#0d1114] text-white shadow-[0_12px_32px_rgba(13,17,20,.12)] transition hover:-translate-y-0.5 hover:bg-transparent hover:text-[#0d1114] hover:ring-1 hover:ring-[#0d1114]"
      >
        <span className="text-xs font-bold uppercase tracking-[.1em]">Send Message</span>
        <ArrowRight size={20} />
      </button>

      <div className="my-12 h-px bg-[#171512]/10" />

      <div className="grid gap-8 md:grid-cols-[1.2fr_.8fr]">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#171512]/40">Coordinates</p>
          <p className="mt-3 text-sm leading-7 text-[#171512]/80">
            OLD NO, 29/1807A3,
            <br />
            Maliyekkal Building,
            <br />
            Thykoodam, Ernakulam,
            <br />
            Kerala
          </p>
        </div>

        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[.12em] text-[#171512]/40">Hotline</p>
          <a href="tel:+919388427373" className="mt-3 block text-xl font-bold text-[#d4a76a]">
            +91 93884 27373
          </a>
        </div>
      </div>

      <div className="h-8" />
    </motion.div>
  );
}
