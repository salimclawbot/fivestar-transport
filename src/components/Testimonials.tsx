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
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            What Our Customers Say
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            34 five-star reviews and counting. 100% of our customers recommend
            us.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10"
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-5 w-5 fill-gold text-gold"
                  />
                ))}
              </div>
              <p className="text-white/80 leading-relaxed mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <div>
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-white/50">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
