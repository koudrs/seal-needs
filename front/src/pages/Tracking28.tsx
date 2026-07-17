import { useState, useEffect, useMemo } from "react";
import { Phone, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TrackingHero } from "../components/28tracking/tracking-hero";
import { AnimatedBackground } from "../components/28tracking/animated-background";
import { LanguageSwitcher } from "../components/28tracking/language-switcher";
import {
  useSEO,
  createLocalBusinessSchema,
  createServiceSchema,
  createWebApplicationSchema,
  createFAQSchema,
} from "../lib/seo";
import { trackPageView, trackPhoneClick, trackLanguageChange, useScrollTracking } from "../lib/analytics";

const BASE_URL = "https://28tracking.com";
const PHONE = "+50766594983";
const PHONE_DISPLAY = "6659-4983";

type Locale = "es" | "en";

const translations = {
  es: {
    nav: {
      contact: "Contactar",
      faq: "FAQ",
    },
    stats: {
      packages: "Paquetes rastreados",
      carriers: "Carriers soportados",
      countries: "Países cubiertos",
      uptime: "Disponibilidad",
    },
    faq: {
      title: "Preguntas Frecuentes",
      subtitle: "Respuestas a las dudas más comunes",
      items: [
        { question: "¿Cómo rastrea 28Tracking mis paquetes de Temu?", answer: "28Tracking se conecta directamente con los sistemas de Temu y sus carriers asociados para mostrarte el estado actualizado de tu paquete en tiempo real." },
        { question: "¿Es gratis usar 28Tracking?", answer: "Sí, el servicio básico de tracking es completamente gratuito. Puedes rastrear cualquier paquete sin costo." },
        { question: "¿Qué tiendas soportan?", answer: "Soportamos Temu, AliExpress, Shein, Amazon, eBay, Wish, y más de 500 carriers internacionales." },
        { question: "¿Cuánto tiempo se actualiza el tracking?", answer: "Los datos se actualizan cada 1-4 horas dependiendo del carrier. Los carriers principales como DHL y FedEx se actualizan cada hora." },
      ],
    },
    footer: {
      tagline: "Seguimiento de carga inteligente",
      copyright: "© 2026 28Tracking. Todos los derechos reservados.",
      privacy: "Privacidad",
      terms: "Términos",
    },
    seo: {
      title: "28Tracking | Rastrea Paquetes Temu, AliExpress, Shein - Tracking Global",
      description: "Rastrea tus paquetes de Temu, AliExpress, Shein y Amazon en tiempo real. Seguimiento de carga desde China, USA y el mundo. Gratis y fácil de usar.",
      keywords: [
        "tracking temu",
        "rastreo aliexpress",
        "seguimiento shein",
        "track package china",
        "cargo tracking",
        "package tracker",
        "28tracking",
        "temu order tracking",
        "aliexpress tracking number",
        "where is my package",
        "international package tracking",
      ],
    },
  },
  en: {
    nav: {
      contact: "Contact",
      faq: "FAQ",
    },
    stats: {
      packages: "Packages tracked",
      carriers: "Carriers supported",
      countries: "Countries covered",
      uptime: "Uptime",
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Answers to common questions",
      items: [
        { question: "How does 28Tracking track my Temu packages?", answer: "28Tracking connects directly with Temu's systems and associated carriers to show you the updated status of your package in real-time." },
        { question: "Is 28Tracking free to use?", answer: "Yes, the basic tracking service is completely free. You can track any package at no cost." },
        { question: "What stores do you support?", answer: "We support Temu, AliExpress, Shein, Amazon, eBay, Wish, and over 500 international carriers." },
        { question: "How often does tracking update?", answer: "Data updates every 1-4 hours depending on the carrier. Major carriers like DHL and FedEx update hourly." },
      ],
    },
    footer: {
      tagline: "Intelligent cargo tracking",
      copyright: "© 2026 28Tracking. All rights reserved.",
      privacy: "Privacy",
      terms: "Terms",
    },
    seo: {
      title: "28Tracking | Track Temu, AliExpress, Shein Packages - Global Tracking",
      description: "Track your Temu, AliExpress, Shein and Amazon packages in real-time. Cargo tracking from China, USA and worldwide. Free and easy to use.",
      keywords: [
        "temu tracking",
        "aliexpress tracking",
        "shein tracking",
        "track package china",
        "cargo tracking",
        "package tracker",
        "28tracking",
        "temu order tracking",
        "aliexpress tracking number",
        "where is my package",
        "international package tracking",
      ],
    },
  },
};

const stats = [
  { key: "packages", value: "2M+" },
  { key: "carriers", value: "500+" },
  { key: "countries", value: "220+" },
  { key: "uptime", value: "99.9%" },
];

export default function Tracking28Page() {
  const [locale, setLocale] = useState<Locale>("es");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const t = translations[locale];

  const seoConfig = useMemo(() => ({
    title: t.seo.title,
    description: t.seo.description,
    keywords: t.seo.keywords,
    canonical: `${BASE_URL}${locale === "en" ? "/en" : ""}`,
    locale: locale === "es" ? "es_PA" : "en_US",
    alternateLocales: [
      { locale: "es", url: BASE_URL },
      { locale: "en", url: `${BASE_URL}/en` },
      { locale: "x-default", url: BASE_URL },
    ],
    ogImage: `${BASE_URL}/og-image.jpg`,
    ogType: "website" as const,
    structuredData: [
      createLocalBusinessSchema({
        name: "28Tracking",
        url: BASE_URL,
        phone: PHONE,
        description: locale === "es"
          ? "Servicio gratuito de rastreo de paquetes internacionales. Rastrea envíos de Temu, AliExpress, Shein y más de 500 carriers."
          : "Free international package tracking service. Track shipments from Temu, AliExpress, Shein and 500+ carriers.",
        address: { city: "Panama City", region: "Panama", country: "PA" },
        priceRange: "Free",
      }),
      createServiceSchema({
        name: locale === "es" ? "Rastreo de Paquetes Global" : "Global Package Tracking",
        description: locale === "es"
          ? "Sistema de tracking en tiempo real para paquetes de Temu, AliExpress, Shein, Amazon y más de 500 carriers internacionales."
          : "Real-time tracking system for packages from Temu, AliExpress, Shein, Amazon and 500+ international carriers.",
        provider: "28Tracking",
        providerUrl: BASE_URL,
        serviceType: "Package Tracking Service",
        areaServed: ["Worldwide"],
      }),
      createWebApplicationSchema({
        name: "28Tracking",
        description: locale === "es"
          ? "Aplicación web gratuita para rastrear paquetes internacionales en tiempo real"
          : "Free web application to track international packages in real-time",
        url: BASE_URL,
        applicationCategory: "UtilitiesApplication",
        offers: { price: "0", priceCurrency: "USD" },
      }),
      createFAQSchema(t.faq.items),
    ],
  }), [locale, t]);

  useSEO(seoConfig);

  useEffect(() => {
    trackPageView("/28tracking", `28Tracking - ${locale === "es" ? "Rastreo" : "Tracking"}`);
    const cleanup = useScrollTracking();
    return cleanup;
  }, [locale]);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const handleLocaleChange = (newLocale: string) => {
    if (newLocale === locale) return;
    trackLanguageChange(locale, newLocale);
    setLocale(newLocale as Locale);
  };

  const handlePhoneClick = () => {
    trackPhoneClick(PHONE);
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-black overflow-x-hidden">
      {/* Skip to main content */}
      <a href="#tracking" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:bg-yellow-500 focus:text-black focus:rounded">
        {locale === "es" ? "Ir al contenido principal" : "Skip to main content"}
      </a>

      {/* Navigation */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-neutral-200"
        role="banner"
      >
        <nav className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" aria-label={locale === "es" ? "Navegación principal" : "Main navigation"}>
          {/* Logo */}
          <motion.a
            href="#"
            className="flex items-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="28Tracking - Home"
          >
            <span className="text-2xl font-black tracking-tighter">
              <span className="text-yellow-500">28</span>
              <span className="text-black">Tracking</span>
            </span>
          </motion.a>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher locale={locale} onLocaleChange={handleLocaleChange} />

            <motion.a
              href={`tel:${PHONE}`}
              onClick={handlePhoneClick}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-black bg-yellow-500 hover:bg-yellow-400 rounded-full transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              aria-label={`${locale === "es" ? "Llamar" : "Call"}: ${PHONE_DISPLAY}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{t.nav.contact}</span>
            </motion.a>
          </div>
        </nav>
      </motion.header>

      <main>
        {/* Hero with Tracking */}
        <section id="tracking" className="relative min-h-screen flex items-center justify-center" aria-labelledby="hero-title">
          <AnimatedBackground />
          <div className="relative z-20 w-full">
            <TrackingHero locale={locale} />
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 sm:py-20 bg-black text-white" aria-label={locale === "es" ? "Estadísticas" : "Statistics"}>
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.key}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-yellow-500 mb-2">{stat.value}</div>
                  <div className="text-neutral-400 text-sm sm:text-base">
                    {t.stats[stat.key as keyof typeof t.stats]}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 sm:py-28 bg-white" aria-labelledby="faq-title">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <motion.header
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="faq-title" className="text-3xl sm:text-4xl font-bold mb-4">{t.faq.title}</h2>
              <p className="text-neutral-600">{t.faq.subtitle}</p>
            </motion.header>

            <div className="space-y-4">
              {t.faq.items.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="border border-neutral-200 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-neutral-50 transition-colors"
                    aria-expanded={expandedFaq === index}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-medium">{faq.question}</span>
                    <ChevronRight className={`h-5 w-5 text-yellow-500 transition-transform ${expandedFaq === index ? "rotate-90" : ""}`} aria-hidden="true" />
                  </button>
                  <AnimatePresence>
                    {expandedFaq === index && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-4 text-neutral-600">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="bg-black text-white py-12"
        role="contentinfo"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <div className="mb-2">
                <span className="text-2xl font-black tracking-tighter">
                  <span className="text-yellow-500">28</span>
                  <span className="text-white">Tracking</span>
                </span>
              </div>
              <p className="text-neutral-500 text-sm">{t.footer.tagline}</p>
            </div>

            <div className="flex items-center gap-6">
              <a href={`tel:${PHONE}`} onClick={handlePhoneClick} className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" aria-hidden="true" />
                {PHONE_DISPLAY}
              </a>
              <a href="/privacy" className="text-neutral-400 hover:text-white transition-colors text-sm">{t.footer.privacy}</a>
              <a href="/terms" className="text-neutral-400 hover:text-white transition-colors text-sm">{t.footer.terms}</a>
            </div>
          </div>

          <div className="border-t border-neutral-800 mt-8 pt-8 text-center">
            <p className="text-sm text-neutral-500">{t.footer.copyright}</p>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
