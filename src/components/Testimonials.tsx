"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah M.",
    location: "Burleigh Heads",
    text: "Absolutely fantastic service! The boys moved our entire 4-bedroom house in under 5 hours. Nothing was damaged, everything was wrapped properly. Will definitely use again for our next move.",
  },
  {
    name: "James T.",
    location: "Robina",
    text: "Had a large couch and dining table delivered from a store in Brisbane. They were on time, super careful getting it through a tricky hallway, and even helped position everything. Top blokes.",
  },
  {
    name: "Michelle & David K.",
    location: "Hope Island",
    text: "We've used Five Star three times now — two house moves and a furniture delivery. Consistently professional, affordable, and reliable. Can't recommend them highly enough.",
  },
  {
    name: "Tom R.",
    location: "Southport",
    text: "Needed a last-minute office move and these guys came through. They were flexible with timing, handled all the desks and equipment with care, and had us set up in the new space by end of day.",
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="testimonials" className="py-24 bg-navy" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto">
            34 five-star reviews and counting. 100% of our customers recommend
            us.
          </p>
        </motion.div>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-2 gap-6 overflow-x-auto md:overflow-visible pb-4 md:pb-0 snap-x snap-mandatory md:snap-none -mx-4 px-4 md:mx-0 md:px-0">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="min-w-[85vw] sm:min-w-[70vw] md:min-w-0 snap-center bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-gold/30 transition-all duration-300"
            >
              {/* Large gold quote mark */}
              <div className="text-gold/30 text-6xl font-serif leading-none mb-2 select-none">
                &ldquo;
              </div>

              {/* Animated stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <motion.div
                    key={j}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={
                      inView ? { opacity: 1, scale: 1 } : {}
                    }
                    transition={{
                      duration: 0.3,
                      delay: 0.3 + i * 0.12 + j * 0.08,
                    }}
                  >
                    <Star className="h-5 w-5 fill-gold text-gold" />
                  </motion.div>
                ))}
              </div>

              <p className="text-white/80 leading-relaxed mb-6">
                {t.text}
              </p>
              <div className="border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-white/40">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
