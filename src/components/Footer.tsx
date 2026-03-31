import { Phone, Mail, Star, Globe, Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy-dark py-12 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-lg font-bold text-white">
                Five Star Transport
              </span>
            </div>
            <p className="text-white/50 text-sm">
              Gold Coast&apos;s most trusted transport &amp; removals company.
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-3">Contact</h4>
            <div className="space-y-2">
              <a
                href="tel:0433936860"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-gold transition-colors"
              >
                <Phone className="h-4 w-4" />
                0433 936 860
              </a>
              <a
                href="mailto:info@fivestar.com.au"
                className="flex items-center gap-2 text-sm text-white/60 hover:text-gold transition-colors"
              >
                <Mail className="h-4 w-4" />
                info@fivestar.com.au
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-3">Follow Us</h4>
            <div className="flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold hover:text-navy transition-colors"
              >
                <Globe className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-gold hover:text-navy transition-colors"
              >
                <Camera className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center text-xs text-white/40">
          &copy; {new Date().getFullYear()} Five Star Transport Co. All rights
          reserved. Gold Coast, QLD.
        </div>
      </div>
    </footer>
  );
}
