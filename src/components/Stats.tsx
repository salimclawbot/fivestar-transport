"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ThumbsUp, Award, Truck } from "lucide-react";

const stats = [
  { icon: Star, label: "Five-Star Reviews", value: 34, suffix: "" },
  { icon: ThumbsUp, label: "Recommended", value: 100, suffix: "%" },
  { icon: Award, label: "Star Rating", value: 5, suffix: "★" },
  { icon: Truck, label: "Jobs Completed", value: 500, suffix: "+" },
];

function Counter({
  target,
  suffix,
  inView,
}: {
  target: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span className="text-4xl sm:text-5xl font-black text-gold drop-shadow-[0_0_20px_rgba(245,166,35,0.3)]">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative z-20 bg-navy-dark py-16 gold-shimmer">
      <div className="mx-auto max-w-6xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 py-6"
            >
              <div className="w-14 h-14 rounded-full bg-gold/10 flex items-center justify-center mb-1">
                <stat.icon className="h-7 w-7 text-gold" />
              </div>
              <Counter
                target={stat.value}
                suffix={stat.suffix}
                inView={inView}
              />
              <span className="text-sm text-white/50 font-medium tracking-wide uppercase">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
