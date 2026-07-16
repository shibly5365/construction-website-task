'use client';

import React, { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Truck, Ship, Plane, Package, Zap, ArrowRight } from 'lucide-react';

const services = [
  { id: 'road', label: 'Road Freight', icon: Truck },
  { id: 'sea', label: 'Sea Freight', icon: Ship },
  { id: 'air', label: 'Air Freight', icon: Plane },
  { id: 'warehouse', label: 'Warehousing', icon: Package },
  { id: 'express', label: 'Express Delivery', icon: Zap },
];

const Contact = () => {
  const [selectedService, setSelectedService] = useState(null);
  const containerRef = React.useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const imageOpacity = useTransform(scrollYProgress, [0, 1], [0.85, 1]);

  return (
    <section ref={containerRef} className="bg-[#F6F2EB] relative" style={{ height: "260vh" }}>
      <div className="sticky top-0 h-screen overflow-hidden flex">
        {/* LEFT COLUMN - Sticky Image */}
        <div className="hidden lg:block lg:w-5/12 relative h-full">
          <motion.div 
            className="absolute inset-0"
            style={{ scale: imageScale, opacity: imageOpacity }}
          >
            <img
              src="https://images.unsplash.com/photo-1586528116311-ad8dd3c83137?q=80&w=2070&auto=format&fit=crop"
              alt="Premium Logistics Fleet"
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F6F2EB]/90 via-[#F6F2EB]/70 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
          </motion.div>

          {/* Overlay Content */}
          <div className="absolute inset-0 flex flex-col justify-center px-16 z-10">
            <div className="max-w-md">
              <div className="inline-flex items-center gap-3 mb-6">
                <div className="w-3 h-3 bg-[#C98A47] rounded-full animate-pulse" />
                <span className="uppercase tracking-[4px] text-sm font-medium text-[#C98A47]">GLOBAL NETWORK</span>
              </div>

              <h1 className="text-7xl font-semibold tracking-tight leading-none text-[#181512]">
                RELIABLE<br />LOGISTICS
              </h1>
              <p className="mt-6 text-xl text-[#4A4035]">Moving your world with precision and care.</p>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN - Scrollable Form */}
        <div className="flex-1 lg:w-7/12 h-full overflow-y-auto lg:overflow-visible bg-[#F6F2EB] lg:bg-transparent">
          <div className="max-w-2xl mx-auto px-8 pt-20 pb-32 lg:pt-32">
            {/* Mobile Header */}
            <div className="lg:hidden mb-12">
              <h1 className="text-6xl font-semibold tracking-tight text-[#181512]">Get In Touch</h1>
            </div>

            {/* Form Content */}
            <div className="space-y-24">
              {/* Step 1: Service Selection */}
              <div>
                <div className="uppercase tracking-widest text-sm text-[#B78657] mb-4">STEP 01</div>
                <h2 className="text-5xl font-semibold tracking-tight mb-10 text-[#181512]">Choose Your Service</h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {services.map((service) => {
                    const Icon = service.icon;
                    const isSelected = selectedService === service.id;
                    return (
                      <motion.button
                        key={service.id}
                        onClick={() => setSelectedService(service.id)}
                        whileHover={{ y: -4 }}
                        whileTap={{ scale: 0.98 }}
                        className={`group p-8 rounded-3xl border text-left transition-all duration-500 ${
                          isSelected 
                            ? 'border-[#C98A47] bg-white shadow-xl' 
                            : 'border-white/60 hover:border-[#C98A47]/40 hover:bg-white/60'
                        }`}
                      >
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors ${isSelected ? 'bg-[#C98A47] text-white' : 'bg-white group-hover:bg-[#F6F2EB]'}`}>
                          <Icon className="w-7 h-7" />
                        </div>
                        <div className="text-2xl font-medium text-[#181512]">{service.label}</div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Personal Information */}
              <div>
                <div className="uppercase tracking-widest text-sm text-[#B78657] mb-4">STEP 02</div>
                <h2 className="text-5xl font-semibold tracking-tight mb-12 text-[#181512]">Tell Us About You</h2>
                
                <div className="space-y-8">
                  {[
                    { label: "Full Name", type: "text" },
                    { label: "Company Name", type: "text" },
                    { label: "Email Address", type: "email" },
                    { label: "Phone Number", type: "tel" },
                    { label: "Pickup Location", type: "text" },
                  ].map((field, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                    >
                      <label className="block text-sm font-medium text-[#4A4035] mb-3">{field.label}</label>
                      <input
                        type={field.type}
                        className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-2xl px-8 py-5 text-lg placeholder:text-[#A38B6B] focus:outline-none transition-all"
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Step 3: Project Details */}
              <div>
                <div className="uppercase tracking-widest text-sm text-[#B78657] mb-4">STEP 03</div>
                <h2 className="text-5xl font-semibold tracking-tight mb-12 text-[#181512]">Project Details</h2>
                
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm font-medium text-[#4A4035] mb-3">Shipment Type</label>
                    <select className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-2xl px-8 py-5 text-lg">
                      <option>Full Truckload (FTL)</option>
                      <option>Less Than Truckload (LTL)</option>
                      <option>Container</option>
                      <option>Special Cargo</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-medium text-[#4A4035] mb-3">Pickup Address</label>
                      <input type="text" className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-2xl px-8 py-5" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A4035] mb-3">Destination</label>
                      <input type="text" className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-2xl px-8 py-5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                      <label className="block text-sm font-medium text-[#4A4035] mb-3">Weight (kg)</label>
                      <input type="number" className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-2xl px-8 py-5" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A4035] mb-3">Expected Date</label>
                      <input type="date" className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-2xl px-8 py-5" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#4A4035] mb-3">Budget Range</label>
                      <select className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-2xl px-8 py-5">
                        <option>$5,000 - $15,000</option>
                        <option>$15,000 - $40,000</option>
                        <option>$40,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#4A4035] mb-3">Additional Details</label>
                    <textarea 
                      rows={5}
                      className="w-full bg-white border border-white/60 focus:border-[#C98A47] rounded-3xl px-8 py-7 resize-y"
                      placeholder="Tell us more about your shipment requirements..."
                    />
                  </div>
                </div>
              </div>

              {/* Step 4: Review & Submit */}
              <div className="pt-8 border-t border-[#E5D9C8]">
                <div className="flex items-start gap-4 mb-12">
                  <input type="checkbox" className="mt-1.5 w-5 h-5 accent-[#C98A47]" />
                  <p className="text-sm text-[#4A4035]">
                    I agree to the <span className="underline">Terms of Service</span> and <span className="underline">Privacy Policy</span>.
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.985 }}
                  className="w-full py-8 bg-[#181512] hover:bg-[#C98A47] text-white text-2xl font-medium rounded-3xl flex items-center justify-center gap-4 group transition-all duration-500"
                >
                  REQUEST QUOTE
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </motion.button>

                <p className="text-center text-sm text-[#8A6F4B] mt-8">We reply within 2 hours during business days</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;