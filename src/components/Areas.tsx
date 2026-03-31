"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";

const suburbs = [
  "Surfers Paradise",
  "Broadbeach",
  "Robina",
  "Burleigh Heads",
  "Southport",
  "Coomera",
  "Hope Island",
  "Helensvale",
  "Mermaid Beach",
  "Palm Beach",
  "Nerang",
  "Varsity Lakes",
];

export default function Areas() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="areas" className="py-24 bg-gray-50" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-4">
            Serving All Gold Coast Suburbs
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto">
            From Coomera to Coolangatta, we cover the entire Gold Coast region.
            Local knowledge, reliable service.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {suburbs.map((suburb, i) => (
            <motion.span
              key={suburb}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.2 + i * 0.05 }}
              className="suburb-chip inline-flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-navy border border-gray-200 shadow-sm cursor-default"
            >
              <MapPin className="h-3.5 w-3.5 text-gold" />
              {suburb}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-gray-400 text-sm mt-8"
        >
          Don&apos;t see your suburb? We likely cover it — give us a call!
        </motion.p>
      </div>
    </section>
  );
}
