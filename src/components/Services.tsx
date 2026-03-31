"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Home, Truck, Wrench } from "lucide-react";

const services = [
  {
    icon: Home,
    title: "Removals",
    description:
      "Residential and commercial removals across the Gold Coast. We handle your belongings with care, from single items to full house moves. Fully equipped trucks and experienced crew.",
  },
  {
    icon: Truck,
    title: "Home Deliveries",
    description:
      "Reliable delivery of furniture, appliances, and large items to your door. Purchased something online or from a store? We'll get it to you safely and on time.",
  },
  {
    icon: Wrench,
    title: "Furniture Assembly",
    description:
      "Professional furniture assembly service. From flat-pack to fully built — we assemble beds, desks, shelving, and more. Save time and avoid the hassle.",
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" className="py-24 bg-gray-50" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mb-4">
            Our Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            From removals to deliveries and assembly — we&apos;ve got your transport
            needs covered across the Gold Coast.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-gold/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-xl bg-navy flex items-center justify-center mb-6 group-hover:bg-gold transition-colors duration-300">
                <service.icon className="h-7 w-7 text-gold group-hover:text-navy transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
