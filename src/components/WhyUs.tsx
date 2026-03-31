"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Heart, Clock, Building2 } from "lucide-react";

const points = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    description:
      "Fully licensed and insured for your peace of mind. Your belongings are protected every step of the way.",
  },
  {
    icon: Heart,
    title: "Careful Handling",
    description:
      "We treat your items like our own. Blankets, straps, and proper technique — no scratches, no damage.",
  },
  {
    icon: Clock,
    title: "On Time, Every Time",
    description:
      "We show up when we say we will. Reliable scheduling and clear communication from booking to delivery.",
  },
  {
    icon: Building2,
    title: "Residential & Commercial",
    description:
      "From studio apartments to office relocations — we have the crew and equipment for jobs of any size.",
  },
];

export default function WhyUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="why-us" className="py-24 bg-white" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mb-4">
            Why Choose Five Star?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            There&apos;s a reason every single customer recommends us. Here&apos;s
            what sets us apart.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {points.map((point, i) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-5">
                <point.icon className="h-8 w-8 text-gold" />
              </div>
              <h3 className="text-lg font-bold text-navy mb-2">
                {point.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
