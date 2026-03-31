"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function SocialProof() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="relative py-28 bg-navy-dark overflow-hidden"
    >
      {/* Subtle background texture */}
      <div className="absolute inset-0 gold-shimmer opacity-50" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight"
        >
          <span className="text-gold">500+</span> Happy Gold Coast
          <br />
          Families Moved
        </motion.h2>
        <motion.div
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="h-[2px] w-32 bg-gold mx-auto mt-8 origin-center"
        />
      </div>
    </section>
  );
}
