"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Send } from "lucide-react";

export default function QuoteForm() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="quote" className="py-24 bg-white" ref={ref}>
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mb-4">
            Get a Free Quote
          </h2>
          <p className="text-gray-600">
            Tell us about your move or delivery and we&apos;ll get back to you
            with a no-obligation quote.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="bg-gray-50 rounded-2xl p-6 sm:p-10 border border-gray-100"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Your Name
              </label>
              <input
                type="text"
                placeholder="John Smith"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="04XX XXX XXX"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Service Type
              </label>
              <select className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition bg-white">
                <option value="">Select a service</option>
                <option value="removals">Removals</option>
                <option value="delivery">Home Delivery</option>
                <option value="assembly">Furniture Assembly</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Preferred Date
              </label>
              <input
                type="date"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5 mb-5">
            <div>
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Moving From
              </label>
              <input
                type="text"
                placeholder="Suburb or address"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-navy mb-1.5">
                Moving To
              </label>
              <input
                type="text"
                placeholder="Suburb or address"
                className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-navy mb-1.5">
              Message
            </label>
            <textarea
              rows={4}
              placeholder="Tell us about your move or delivery..."
              className="w-full rounded-lg border border-gray-200 px-4 py-3 text-sm focus:border-gold focus:ring-2 focus:ring-gold/20 outline-none transition resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-4 text-lg font-bold text-navy hover:bg-gold-light transition-colors"
          >
            <Send className="h-5 w-5" />
            Send Quote Request
          </button>
        </motion.form>
      </div>
    </section>
  );
}
