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
    <section id="why-us" className="py-24 bg-white overflow-hidden" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative rounded-2xl overflow-hidden h-[400px] lg:h-[560px]"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=800&q=80')",
              }}
            />
            <div className="absolute inset-0 bg-navy/30" />
            {/* Gold accent corners */}
            <div className="absolute top-0 left-0 w-24 h-24">
              <div className="absolute top-0 left-0 w-full h-1 bg-gold" />
              <div className="absolute top-0 left-0 h-full w-1 bg-gold" />
            </div>
            <div className="absolute bottom-0 right-0 w-24 h-24">
              <div className="absolute bottom-0 right-0 w-full h-1 bg-gold" />
              <div className="absolute bottom-0 right-0 h-full w-1 bg-gold" />
            </div>
          </motion.div>

          {/* Right: Trust points */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-4">
                Why Choose
                <br />
                <span className="text-gold">Five Star?</span>
              </h2>
              <p className="text-gray-500">
                There&apos;s a reason every single customer recommends us.
              </p>
            </motion.div>

            <div className="space-y-8">
              {points.map((point, i) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, x: 60 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                  className="flex gap-5"
                >
                  <div className="shrink-0 w-14 h-14 rounded-xl bg-gold/10 flex items-center justify-center">
                    <point.icon className="h-7 w-7 text-gold" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-navy mb-1">
                      {point.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
