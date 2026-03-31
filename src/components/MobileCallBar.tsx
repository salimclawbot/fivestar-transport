"use client";

import { Phone } from "lucide-react";

export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-gold shadow-[0_-4px_20px_rgba(0,0,0,0.15)]">
      <a
        href="tel:0433936860"
        className="flex items-center justify-center gap-2 py-4 text-navy font-bold text-lg"
      >
        <Phone className="h-5 w-5" />
        Call Now: 0433 936 860
      </a>
    </div>
  );
}
