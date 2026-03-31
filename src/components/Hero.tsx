"use client";

import { motion } from "framer-motion";
import { Phone, FileText, Star } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600518464441-9154a4dea21b?auto=format&fit=crop&w=1920&q=80')",
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-navy-dark/85" />

      {/* Gold accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0" />

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center pt-20">
        {/* Stars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex justify-center gap-1 mb-6"
        >
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className="h-8 w-8 fill-gold text-gold"
            />
          ))}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-4xl sm:text-5xl lg:text-7xl font-extrabold text-white leading-tight mb-4"
        >
          Gold Coast&apos;s{" "}
          <span className="text-gold">5-Star</span>
          <br />
          Transport Team
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10"
        >
          Trusted removals, deliveries &amp; furniture assembly across the Gold
          Coast. 100% recommended by every single customer.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="tel:0433936860"
            className="inline-flex items-center gap-3 rounded-full bg-gold px-8 py-4 text-lg font-bold text-navy hover:bg-gold-light transition-colors shadow-lg shadow-gold/25"
          >
            <Phone className="h-5 w-5" />
            Call Now: 0433 936 860
          </a>
          <a
            href="#quote"
            className="inline-flex items-center gap-3 rounded-full border-2 border-white/30 px-8 py-4 text-lg font-bold text-white hover:border-gold hover:text-gold transition-colors"
          >
            <FileText className="h-5 w-5" />
            Get a Free Quote
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-2.5 rounded-full bg-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
