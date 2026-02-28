"use client";

import { Phone, ChevronRight, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import type { AnalyticsData } from "@/lib/types";
import analyticsData from "../data/analytics.json";
import { TrackingHero } from "@/components/landing/tracking-hero";
import { FeaturesGrid } from "@/components/landing/features-grid";
import { StatsSection } from "@/components/landing/stats-section";
import { AnimatedBackground } from "@/components/landing/animated-background";
import { Button } from "@/components/ui/button";

const navItems = [
  { href: "#rastreo", label: "Rastreo" },
  { href: "#servicios", label: "Servicios" },
  { href: "#nosotros", label: "Nosotros" },
];

export default function LandingPage() {
  const data = analyticsData as AnalyticsData;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Navigation */}
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-800/50 bg-black/95 backdrop-blur-xl"
      >
        <div className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <motion.a
            href="#"
            className="group flex items-center z-10"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-xl font-bold tracking-tight">
              <span className="text-white group-hover:text-neutral-200 transition-colors">PRS</span>
              <span className="text-neutral-500 group-hover:text-neutral-400 transition-colors"> Delivery</span>
            </span>
          </motion.a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center justify-center flex-1">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="flex items-center gap-1 bg-neutral-900/50 rounded-full px-2 py-1.5 border border-neutral-800/50"
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="px-4 py-1.5 text-sm text-neutral-400 hover:text-white hover:bg-neutral-800/50 rounded-full transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Desktop CTA */}
          <motion.a
            href="tel:66594983"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white bg-neutral-900/50 hover:bg-neutral-800/50 border border-neutral-800/50 rounded-full transition-all"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <Phone className="h-4 w-4" />
            <span>66594983</span>
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-black/98 border-t border-neutral-800/50"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="block px-4 py-3 text-neutral-300 hover:text-white hover:bg-neutral-800/50 rounded-lg transition-all"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.label}
                  </motion.a>
                ))}
                <motion.a
                  href="tel:66594983"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-2 px-4 py-3 text-amber-500 hover:bg-neutral-800/50 rounded-lg transition-all"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Phone className="h-4 w-4" />
                  <span>66594983</span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero with Animated Background - Full viewport centered */}
      <section id="rastreo" className="relative h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="relative z-20 w-full pt-16">
          <TrackingHero />
        </div>
      </section>

      {/* Features */}
      <section id="servicios" className="py-16 sm:py-24 bg-neutral-950 relative overflow-hidden">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.5 }}
          viewport={{ once: true }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-neutral-800/20 via-transparent to-transparent"
        />
        <FeaturesGrid />
      </section>

      {/* Stats */}
      <section id="nosotros" className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-neutral-950 via-black to-black" />
        <StatsSection summary={data.summary} />
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-neutral-950 via-black to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-amber-950/20 via-transparent to-transparent" />

        {/* Animated decorative elements */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 border border-amber-500/20 rounded-full"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 border border-amber-500/20 rounded-full"
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 sm:px-6 text-center relative"
        >
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-2xl sm:text-3xl md:text-5xl font-bold mb-4 sm:mb-6 tracking-tight"
          >
            Más que un servicio, ofrecemos{" "}
            <span className="bg-linear-to-r from-amber-400 to-amber-600 bg-clip-text text-transparent">tranquilidad</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed px-4"
          >
            Trabajamos con procesos claros, tecnología de rastreo en tiempo real y un equipo comprometido con cada entrega.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center px-4"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                className="w-full sm:w-auto bg-white hover:bg-neutral-100 text-black font-semibold px-8 h-14 rounded-full shadow-lg shadow-white/10 transition-all hover:shadow-white/20"
              >
                Contáctanos
                <ChevronRight className="h-5 w-5 ml-2" />
              </Button>
            </motion.div>
            <motion.a href="tel:66594983" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto border-neutral-700 text-neutral-300 hover:text-white hover:bg-neutral-800/50 hover:border-neutral-600 px-8 h-14 rounded-full transition-all"
              >
                <Phone className="h-5 w-5 mr-2" />
                66594983
              </Button>
            </motion.a>
          </motion.div>
        </motion.div>
      </section>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="border-t border-neutral-800/50 bg-black py-8 sm:py-12"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3 text-center md:text-left">
              <div>
                <span className="text-lg font-bold tracking-tight">
                  <span className="text-white">PRS</span>
                  <span className="text-neutral-500"> Delivery</span>
                </span>
                <p className="text-xs text-neutral-600">Logística inteligente y confiable</p>
              </div>
            </div>
            <div className="flex items-center gap-4 sm:gap-6 text-sm text-neutral-500">
              {navItems.map((item) => (
                <a key={item.href} href={item.href} className="hover:text-neutral-300 transition-colors">
                  {item.label}
                </a>
              ))}
            </div>
            <p className="text-sm text-neutral-600">© 2026 PRS Delivery</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
