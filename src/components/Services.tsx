"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    title: "Removals",
    description:
      "Residential and commercial removals across the Gold Coast. We handle your belongings with care, from single items to full house moves. Fully equipped trucks and experienced crew.",
    image:
      "https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Home Deliveries",
    description:
      "Reliable delivery of furniture, appliances, and large items to your door. Purchased something online or from a store? We'll get it to you safely and on time.",
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Furniture Assembly",
    description:
      "Professional furniture assembly service. From flat-pack to fully built — we assemble beds, desks, shelving, and more. Save time and avoid the hassle.",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 bg-navy" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Our Services
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            From removals to deliveries and assembly — we&apos;ve got your
            transport needs covered across the Gold Coast.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 60 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="service-card group relative rounded-2xl overflow-hidden border-2 border-transparent hover:border-gold/50 transition-all duration-500 cursor-pointer"
              style={{ minHeight: "420px" }}
            >
              {/* Background image with zoom */}
              <div className="absolute inset-0 overflow-hidden">
                <div
                  className="service-card-img absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url('${service.image}')` }}
                />
              </div>

              {/* Dark overlay — gets lighter on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy-dark via-navy-dark/80 to-navy-dark/40 group-hover:from-navy-dark group-hover:via-navy-dark/70 group-hover:to-navy-dark/30 transition-all duration-500" />

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-end h-full p-8">
                <div className="transform group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="w-12 h-1 bg-gold mb-4 rounded-full" />
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-white/70 leading-relaxed text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
