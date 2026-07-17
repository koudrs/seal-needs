import { Phone, ChevronRight, Menu, X, Star, MapPin, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { TrackingHero } from "../components/landing/tracking-hero";
import { AnimatedBackground } from "../components/landing/animated-background";
import { Button } from "../components/ui/button";
import {
  useSEO,
  createLocalBusinessSchema,
  createServiceSchema,
  createWebApplicationSchema,
  createFAQSchema,
} from "../lib/seo";
import { trackPageView, trackPhoneClick, useScrollTracking } from "../lib/analytics";
import logoImg from "../img/logo_prs_delivery_drive.png";

const BASE_URL = "https://prsdelivery.com";
const PHONE = "+50766594983";
const PHONE_DISPLAY = "6659-4983";

const navItems = [
  { href: "#rastreo", label: "Rastreo" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#faq", label: "FAQ" },
];

const faqs = [
  {
    question: "¿Cómo rastrea PRS Delivery mis paquetes?",
    answer: "Cuando tu paquete llega a nuestro almacén, lo escaneamos y puedes rastrearlo en tiempo real a través de nuestra plataforma hasta que llegue a tu puerta.",
  },
  {
    question: "¿Cuánto tiempo tarda un envío internacional?",
    answer: "Los envíos marítimos tardan 25-35 días, mientras que envíos aéreos express llegan en 7-12 días. El tiempo varía según el origen y destino.",
  },
  {
    question: "¿Puedo consolidar varios paquetes en uno solo?",
    answer: "¡Sí! Consolidamos todos tus paquetes gratis en nuestro almacén. Ahorra en envío combinando varias compras en un solo paquete.",
  },
  {
    question: "¿Qué pasa si mi paquete se pierde o daña?",
    answer: "Todos los envíos incluyen seguro sin costo extra. Si algo pasa, procesamos tu reclamo en 24-48 horas y te reembolsamos el valor declarado.",
  },
  {
    question: "¿Entregan a domicilio?",
    answer: "Sí, entregamos en todo el territorio nacional. También tenemos puntos de retiro disponibles.",
  },
];

const stats = [
  { value: "500K+", label: "Paquetes entregados" },
  { value: "70K+", label: "Clientes satisfechos" },
  { value: "99.2%", label: "Entregas a tiempo" },
  { value: "24/7", label: "Soporte disponible" },
];

const testimonials = [
  { name: "María G.", text: "El tracking es súper preciso y siempre sé dónde está mi paquete. Nunca me han fallado.", rating: 5 },
  { name: "Carlos R.", text: "Excelente servicio, mis paquetes llegan rápido y en perfectas condiciones. Recomendado 100%.", rating: 5 },
  { name: "Ana L.", text: "La consolidación me ahorra mucho dinero. El mejor servicio que he usado.", rating: 5 },
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  useSEO({
    title: "PRS Delivery | Rastreo de Paquetes Temu, AliExpress, Shein - Casillero Panamá",
    description: "Rastrea tus paquetes de Temu, AliExpress, Shein y Amazon en tiempo real. Casillero en Miami y China con entrega a domicilio en todo Panamá.",
    keywords: [
      "rastreo paquetes panama",
      "tracking temu panama",
      "casillero miami panama",
      "envios china panama",
      "aliexpress panama",
      "shein panama tracking",
      "courrier panama",
      "po box panama",
      "compras por internet panama",
      "amazon panama",
      "paqueteria panama",
      "envios usa panama",
      "casillero virtual panama",
      "importar china panama",
    ],
    canonical: BASE_URL,
    locale: "es_PA",
    ogImage: `${BASE_URL}/og-image.jpg`,
    ogType: "website",
    structuredData: [
      createLocalBusinessSchema({
        name: "PRS Delivery",
        url: BASE_URL,
        phone: PHONE,
        description: "Servicio de casillero y envíos internacionales. Rastrea paquetes de Temu, AliExpress, Shein y Amazon con entrega a domicilio en Panamá.",
        address: { city: "Ciudad de Panamá", region: "Panamá", country: "PA" },
        openingHours: ["Mo-Fr 08:00-18:00", "Sa 09:00-14:00"],
        priceRange: "$$",
      }),
      createServiceSchema({
        name: "Rastreo de Paquetes Internacionales",
        description: "Sistema de tracking en tiempo real para paquetes de Temu, AliExpress, Shein, Amazon y cualquier compra online desde USA o China.",
        provider: "PRS Delivery",
        providerUrl: BASE_URL,
        serviceType: "Package Tracking Service",
        areaServed: ["Panama", "United States", "China"],
      }),
      createWebApplicationSchema({
        name: "PRS Tracking",
        description: "Aplicación web para rastrear paquetes de compras internacionales en tiempo real",
        url: BASE_URL,
        applicationCategory: "BusinessApplication",
        offers: { price: "0", priceCurrency: "USD" },
      }),
      createFAQSchema(faqs),
    ],
  });

  useEffect(() => {
    trackPageView("/landing", "PRS Delivery - Rastreo de Paquetes");
    const cleanup = useScrollTracking();
    return cleanup;
  }, []);

  const handlePhoneClick = () => {
    trackPhoneClick(PHONE);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Skip to main content - Accessibility */}
      <a href="#rastreo" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:bg-gold-500 focus:text-black focus:rounded">
        Ir al contenido principal
      </a>

      {/* Navigation */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-800/50 bg-black/95 backdrop-blur-xl"
        role="banner"
      >
        <nav className="container mx-auto px-4 sm:px-6 h-16 flex items-center justify-between" aria-label="Navegación principal">
          {/* Logo */}
          <motion.a
            href="#"
            className="group flex items-center gap-3 z-10"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label="PRS Delivery - Ir al inicio"
          >
            <img
              src={logoImg}
              alt="PRS Delivery PTY"
              className="h-12 w-auto"
            />
            <div className="hidden sm:flex flex-col">
              <span className="text-lg font-bold tracking-tight leading-tight">
                <span className="bg-linear-to-r from-gold-400 to-gold-500 bg-clip-text text-transparent">PRS</span>
                <span className="text-white"> Delivery</span>
              </span>
              <span className="text-[10px] text-neutral-500 tracking-wider uppercase">Delivery</span>
            </div>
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
            href={`tel:${PHONE}`}
            onClick={handlePhoneClick}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
            className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-neutral-900 hover:text-black bg-linear-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 rounded-full transition-all shadow-lg shadow-gold-500/20"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            aria-label={`Llamar a PRS Delivery: ${PHONE_DISPLAY}`}
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="font-semibold">{PHONE_DISPLAY}</span>
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="md:hidden p-2 text-neutral-400 hover:text-white transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
          </motion.button>
        </nav>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-menu"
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
                  href={`tel:${PHONE}`}
                  onClick={() => { setMobileMenuOpen(false); handlePhoneClick(); }}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-2 px-4 py-3 text-gold-500 hover:bg-neutral-800/50 rounded-lg transition-all"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{PHONE_DISPLAY}</span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <main>
        {/* Hero with Tracking */}
        <section id="rastreo" className="relative h-screen flex items-center justify-center" aria-labelledby="hero-title">
          <AnimatedBackground />
          <div className="relative z-20 w-full pt-16">
            <TrackingHero />
          </div>
        </section>

        {/* Stats */}
        <section id="nosotros" className="py-20 sm:py-28 bg-neutral-950 relative overflow-hidden" aria-label="Estadísticas de PRS Delivery">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--tw-gradient-stops))] from-gold-900/20 via-transparent to-transparent"
          />
          <div className="container mx-auto px-4 sm:px-6 relative">
            {/* Logo Feature Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="mb-8"
              >
                <img
                  src={logoImg}
                  alt="PRS Delivery PTY"
                  className="h-32 sm:h-40 md:h-48 w-auto mx-auto drop-shadow-[0_0_30px_rgba(234,179,8,0.3)]"
                />
              </motion.div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                La confianza de{" "}
                <span className="bg-linear-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">miles de clientes</span>
              </h2>
              <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
                Años de experiencia nos respaldan en cada entrega
              </p>
            </motion.div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-linear-to-r from-gold-400 to-gold-600 bg-clip-text text-transparent mb-2">{stat.value}</div>
                  <div className="text-neutral-400 text-sm sm:text-base">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Testimonials */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <motion.blockquote
                  key={testimonial.name}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-6 bg-neutral-900/50 border border-neutral-800/50 rounded-2xl hover:border-gold-500/30 transition-colors"
                >
                  <div className="flex gap-1 mb-4" aria-label={`${testimonial.rating} de 5 estrellas`}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold-500 text-gold-500" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-neutral-300 mb-4">"{testimonial.text}"</p>
                  <footer className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-linear-to-br from-gold-400 to-gold-600 flex items-center justify-center text-black font-semibold">
                      {testimonial.name[0]}
                    </div>
                    <div>
                      <cite className="text-white font-medium not-italic">{testimonial.name}</cite>
                      <div className="text-neutral-500 text-sm">Cliente verificado</div>
                    </div>
                  </footer>
                </motion.blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 sm:py-28 relative overflow-hidden" aria-labelledby="faq-title">
          <div className="absolute inset-0 bg-linear-to-b from-neutral-950 via-black to-black" />
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl relative">
            <motion.header
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 id="faq-title" className="text-3xl sm:text-4xl font-bold mb-4">Preguntas Frecuentes</h2>
              <p className="text-neutral-400">Todo lo que necesitas saber sobre nuestro servicio</p>
            </motion.header>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="border border-neutral-800/50 rounded-xl overflow-hidden hover:border-gold-500/30 transition-colors"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-neutral-900/50 transition-colors"
                    aria-expanded={expandedFaq === index}
                    aria-controls={`faq-answer-${index}`}
                  >
                    <span className="font-medium">{faq.question}</span>
                    <ChevronRight className={`h-5 w-5 text-gold-500 transition-transform ${expandedFaq === index ? "rotate-90" : ""}`} aria-hidden="true" />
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
                        <p className="px-6 pb-4 text-neutral-400">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 sm:py-28 relative overflow-hidden" aria-labelledby="cta-title">
          <div className="absolute inset-0 bg-linear-to-b from-black via-neutral-950 to-black" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-gold-900/20 via-transparent to-transparent" />

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.15, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 border border-gold-500/20 rounded-full"
            aria-hidden="true"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 0.1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-100 h-100 border border-gold-500/20 rounded-full"
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="container mx-auto px-4 sm:px-6 text-center relative"
          >
            <h2 id="cta-title" className="text-2xl sm:text-3xl md:text-5xl font-bold mb-6 tracking-tight">
              Más que un servicio, ofrecemos{" "}
              <span className="bg-linear-to-r from-gold-400 via-gold-500 to-gold-600 bg-clip-text text-transparent">tranquilidad</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-2xl mx-auto mb-10">
              Trabajamos con procesos claros, tecnología de rastreo en tiempo real y un equipo comprometido con cada entrega.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a href="#rastreo" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-linear-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-black font-semibold px-8 h-14 rounded-full shadow-lg shadow-gold-500/20"
                >
                  Rastrear Paquete
                  <ChevronRight className="h-5 w-5 ml-2" aria-hidden="true" />
                </Button>
              </motion.a>
              <motion.a href={`tel:${PHONE}`} onClick={handlePhoneClick} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-gold-500/50 text-gold-500 hover:text-gold-400 hover:bg-gold-500/10 hover:border-gold-400 px-8 h-14 rounded-full"
                >
                  <Phone className="h-5 w-5 mr-2" aria-hidden="true" />
                  {PHONE_DISPLAY}
                </Button>
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="border-t border-neutral-800/50 bg-black py-12"
        role="contentinfo"
      >
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div className="flex flex-col items-center md:items-start">
              <img
                src={logoImg}
                alt="PRS Delivery PTY"
                className="h-20 w-auto mb-4"
              />
              <p className="text-neutral-500 text-sm max-w-md text-center md:text-left">
                Tu socio confiable para rastreo de paquetes internacionales. Rastrea tus compras de cualquier tienda online.
              </p>
            </div>
            <nav aria-label="Enlaces rápidos" className="text-center md:text-left">
              <h3 className="text-white font-semibold mb-4">Enlaces</h3>
              <ul className="space-y-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a href={item.href} className="text-neutral-500 hover:text-gold-500 text-sm transition-colors">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="text-center md:text-left">
              <h3 className="text-white font-semibold mb-4">Contacto</h3>
              <ul className="space-y-2 text-sm text-neutral-500">
                <li>
                  <a href={`tel:${PHONE}`} onClick={handlePhoneClick} className="hover:text-gold-500 transition-colors flex items-center gap-2 justify-center md:justify-start">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {PHONE_DISPLAY}
                  </a>
                </li>
                <li className="flex items-center gap-2 justify-center md:justify-start">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  Lun-Vie: 8am-6pm
                </li>
                <li className="flex items-center gap-2 justify-center md:justify-start">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Oficina Central
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800/50 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-neutral-600">© {new Date().getFullYear()} PRS Delivery PTY. Todos los derechos reservados.</p>
            <div className="flex gap-6 text-sm text-neutral-600">
              <a href="/privacy" className="hover:text-gold-500 transition-colors">Privacidad</a>
              <a href="/terms" className="hover:text-gold-500 transition-colors">Términos</a>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}
