"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Star, ThumbsUp, Award, Truck } from "lucide-react";

const stats = [
  { icon: Star, label: "Five-Star Reviews", value: 34, suffix: "" },
  { icon: ThumbsUp, label: "Recommended", value: 100, suffix: "%" },
  { icon: Award, label: "Star Rating", value: 5, suffix: "\u2605" },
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
    <span className="text-3xl sm:text-4xl font-extrabold text-gold">
      {count}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative -mt-16 z-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-5xl rounded-2xl bg-navy shadow-2xl border border-white/10"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/10">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-2 py-8 px-4"
            >
              <stat.icon className="h-6 w-6 text-gold/70 mb-1" />
              <Counter target={stat.value} suffix={stat.suffix} inView={inView} />
              <span className="text-xs sm:text-sm text-white/60 text-center">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
