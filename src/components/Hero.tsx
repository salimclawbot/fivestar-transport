"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Phone, FileText, Star, ChevronDown } from "lucide-react";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const headlineWords = [
    { text: "5", gold: true, large: true },
    { text: "-Star", gold: true, large: false },
    { text: "Transport", gold: false, large: false },
  ];

  return (
    <section
      ref={ref}
      className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 bg-cover bg-center scale-110"
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
      </motion.div>

      {/* Dark navy overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-dark/90 via-navy/85 to-navy-dark/95" />

      {/* Star particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <span key={i} className="star-particle">
            ★
          </span>
        ))}
      </div>

      {/* Gold accent line top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0" />

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 mx-auto max-w-5xl px-4 text-center"
      >
        {/* Line 1: "Gold Coast's" */}
        <motion.p
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="text-lg sm:text-xl md:text-2xl font-semibold text-white/70 tracking-[0.2em] uppercase mb-4"
        >
          Gold Coast&apos;s
        </motion.p>

        {/* Line 2: "5-Star Transport" with stagger */}
        <div className="flex items-center justify-center gap-3 sm:gap-5 mb-6 flex-wrap">
          {headlineWords.map((word, i) => (
            <motion.span
              key={word.text}
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.5 + i * 0.15,
                ease: "easeOut",
              }}
              className={`font-black leading-none ${
                word.gold ? "text-gold" : "text-white"
              } ${
                word.large
                  ? "text-7xl sm:text-8xl lg:text-9xl"
                  : "text-5xl sm:text-6xl lg:text-8xl"
              }`}
            >
              {word.text === "5" ? (
                <>
                  5
                  <span className="text-gold inline-block ml-1">★</span>
                </>
              ) : (
                word.text
              )}
            </motion.span>
          ))}
        </div>

        {/* Gold horizontal line */}
        <div className="flex justify-center mb-8">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            className="h-[2px] w-48 sm:w-64 bg-gradient-to-r from-transparent via-gold to-transparent origin-left"
          />
        </div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5 }}
          className="text-lg sm:text-xl text-white/70 font-medium tracking-wide mb-10"
        >
          Removals &middot; Deliveries &middot; Furniture Assembly
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
        >
          <a
            href="tel:0433936860"
            className="group inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-lg font-bold text-navy hover:bg-gold-light transition-all duration-300 shadow-lg shadow-gold/25 hover:shadow-gold/40 hover:scale-105"
          >
            <Phone className="h-5 w-5 group-hover:rotate-12 transition-transform" />
            Call Now: 0433 936 860
          </a>
          <a
            href="#quote"
            className="inline-flex items-center gap-3 rounded-full border-2 border-white/30 px-8 py-4 text-lg font-bold text-white hover:border-gold hover:text-gold transition-all duration-300 hover:scale-105"
          >
            <FileText className="h-5 w-5" />
            Get a Free Quote
          </a>
        </motion.div>

        {/* Star reviews badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 2.2 }}
          className="flex items-center justify-center gap-2"
        >
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-gold text-gold" />
            ))}
          </div>
          <span className="text-white/60 text-sm font-medium">
            34 Five-Star Reviews
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-white/40 text-xs uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="h-6 w-6 text-gold/60" />
        </motion.div>
      </motion.div>
    </section>
  );
}
