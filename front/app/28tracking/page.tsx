"use client";

import { useState } from "react";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { TrackingHero } from "@/components/28tracking/tracking-hero";
import { AnimatedBackground } from "@/components/28tracking/animated-background";
import { LanguageSwitcher } from "@/components/28tracking/language-switcher";

const translations = {
  es: {
    contact: "Contactar",
    footer: "© 2026 28Tracking. Seguimiento de carga.",
  },
  en: {
    contact: "Contact",
    footer: "© 2026 28Tracking. Cargo tracking.",
  },
};

export default function Tracking28Page() {
  const [locale, setLocale] = useState("es");
  const t = translations[locale as keyof typeof translations];

  return (
    <div className="min-h-screen bg-neutral-50 text-black overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-neutral-200"
      >
        <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-2xl font-black tracking-tighter">
              <span className="text-yellow-500">28</span>
              <span className="text-black">Tracking</span>
            </span>
          </motion.a>

          {/* Right side - Language + Contact */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} onLocaleChange={setLocale} />

            <motion.a
              href="tel:66594983"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-yellow-500 hover:bg-yellow-600 rounded-full transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Phone className="h-4 w-4" />
              <span>{t.contact}</span>
            </motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Hero with Background */}
      <section className="relative min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="relative z-20 w-full">
          <TrackingHero locale={locale} />
        </div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-black text-white py-8"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center">
              <span className="text-lg font-black tracking-tighter">
                <span className="text-yellow-500">28</span>
                <span className="text-white">Tracking</span>
              </span>
            </div>
            <p className="text-sm text-neutral-500">
              {t.footer}
            </p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
