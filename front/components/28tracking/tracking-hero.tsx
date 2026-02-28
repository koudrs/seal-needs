"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, Truck, MapPin, CheckCircle, Clock, Box, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface TrackingHeroProps {
  locale: string;
}

const translations = {
  es: {
    subtitle: "Seguimiento de carga en tiempo real",
    placeholder: "XXXX-XXXX-XXXX",
    searching: "Buscando...",
    noNumber: "¿Sin número?",
    viewDemo: "Ver demo",
    tracking: "Rastreando",
    searchAnother: "Buscar otro...",
    origin: "Origen",
    destination: "Destino",
    weight: "Peso",
    estimatedDelivery: "Entrega estimada",
    trackingHistory: "Historial de seguimiento",
    events: "eventos",
    current: "Actual",
    searchAnotherPackage: "Buscar otro paquete",
    steps: {
      packageReceived: "Paquete recibido",
      inTransit: "En tránsito internacional",
      arrivedCountry: "Llegó al país",
      outForDelivery: "En camino de entrega",
      delivered: "Entregado",
    },
    locations: {
      distributionCenter: "Centro de Distribución Miami",
      flight: "Vuelo PA-507",
      airport: "Aeropuerto Tocumen, Panamá",
      withDriver: "Con driver: Carlos M.",
      recipientAddress: "Dirección del destinatario",
    },
    demo: {
      estimatedDelivery: "Hoy, 4:00 PM - 6:00 PM",
      origin: "Miami, FL",
      destination: "Ciudad de Panamá",
      weight: "2.5 kg",
    },
  },
  en: {
    subtitle: "Real-time cargo tracking",
    placeholder: "XXXX-XXXX-XXXX",
    searching: "Searching...",
    noNumber: "No tracking number?",
    viewDemo: "View demo",
    tracking: "Tracking",
    searchAnother: "Search another...",
    origin: "Origin",
    destination: "Destination",
    weight: "Weight",
    estimatedDelivery: "Estimated delivery",
    trackingHistory: "Tracking history",
    events: "events",
    current: "Current",
    searchAnotherPackage: "Search another package",
    steps: {
      packageReceived: "Package received",
      inTransit: "In international transit",
      arrivedCountry: "Arrived in country",
      outForDelivery: "Out for delivery",
      delivered: "Delivered",
    },
    locations: {
      distributionCenter: "Miami Distribution Center",
      flight: "Flight PA-507",
      airport: "Tocumen Airport, Panama",
      withDriver: "With driver: Carlos M.",
      recipientAddress: "Recipient address",
    },
    demo: {
      estimatedDelivery: "Today, 4:00 PM - 6:00 PM",
      origin: "Miami, FL",
      destination: "Panama City",
      weight: "2.5 kg",
    },
  },
};

export function TrackingHero({ locale }: TrackingHeroProps) {
  const t = translations[locale as keyof typeof translations] || translations.es;
  const [trackingNumber, setTrackingNumber] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  const DEMO_TRACKING = {
    trackingNumber: "28TRK-9876-5432",
    status: "in_transit",
    estimatedDelivery: t.demo.estimatedDelivery,
    origin: t.demo.origin,
    destination: t.demo.destination,
    weight: t.demo.weight,
    steps: [
      { id: 1, status: "completed", title: t.steps.packageReceived, location: t.locations.distributionCenter, date: "Feb 26, 2026", time: "09:45 AM", icon: Box },
      { id: 2, status: "completed", title: t.steps.inTransit, location: t.locations.flight, date: "Feb 27, 2026", time: "02:30 PM", icon: Package },
      { id: 3, status: "completed", title: t.steps.arrivedCountry, location: t.locations.airport, date: "Feb 27, 2026", time: "08:15 PM", icon: MapPin },
      { id: 4, status: "current", title: t.steps.outForDelivery, location: t.locations.withDriver, date: "Feb 28, 2026", time: "10:30 AM", icon: Truck },
      { id: 5, status: "pending", title: t.steps.delivered, location: t.locations.recipientAddress, date: "Feb 28, 2026", time: "Est. 4:00 PM", icon: CheckCircle },
    ],
  };

  const handleSearch = () => {
    if (!trackingNumber.trim()) return;
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setShowResult(true);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  const handleClose = () => {
    setShowResult(false);
    setTrackingNumber("");
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 relative">
      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center"
          >
            <div className="text-center max-w-2xl mx-auto">
              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="mb-8"
              >
                <span className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter">
                  <span className="text-yellow-500">28</span>
                  <span className="text-black">Tracking</span>
                </span>
              </motion.div>

              {/* Subtitle */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-lg sm:text-xl text-neutral-600 mb-10"
              >
                {t.subtitle}
              </motion.p>

              {/* Search Box */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="w-full"
              >
                <div className="flex flex-col sm:flex-row gap-4 items-stretch">
                  <div className="relative flex-3">
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-6 w-6 text-neutral-300" />
                    <Input
                      type="text"
                      placeholder={t.placeholder}
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value.toUpperCase())}
                      onKeyDown={handleKeyPress}
                      className="pl-14 h-18 bg-white border border-neutral-200 text-black placeholder:text-neutral-300 focus:border-yellow-500 focus:ring-yellow-500/20 text-xl sm:text-2xl font-mono font-semibold tracking-wide rounded-xl shadow-sm w-full"
                    />
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      size="lg"
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="h-18 w-18 p-0 bg-yellow-500 hover:bg-yellow-400 text-black rounded-xl"
                    >
                      {isSearching ? (
                        <motion.div
                          className="w-7 h-7 border-3 border-black/30 border-t-black rounded-full"
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        />
                      ) : (
                        <Search className="h-7 w-7" strokeWidth={2.5} />
                      )}
                    </Button>
                  </motion.div>
                </div>

                {/* Demo link */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  onClick={() => {
                    setTrackingNumber("28TRK-9876-5432");
                    setIsSearching(true);
                    setTimeout(() => {
                      setIsSearching(false);
                      setShowResult(true);
                    }, 1000);
                  }}
                  className="mt-6 text-sm text-neutral-500 hover:text-yellow-600 transition-colors"
                >
                  {t.noNumber} <span className="underline font-medium">{t.viewDemo}</span>
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-24 pb-8 min-h-screen"
          >
            {/* Sticky header */}
            <div className="sticky top-16 z-30 bg-white/90 backdrop-blur-xl -mx-4 px-4 sm:-mx-6 sm:px-6 py-4 mb-6 border-b border-neutral-200">
              <div className="max-w-4xl mx-auto flex items-center gap-4">
                <div className="flex-1 flex items-center gap-3">
                  <div className="hidden sm:flex w-10 h-10 rounded-full bg-yellow-500 items-center justify-center shrink-0">
                    <Package className="h-5 w-5 text-black" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500">{t.tracking}</p>
                    <p className="text-sm sm:text-base font-bold text-black font-mono truncate">
                      {DEMO_TRACKING.trackingNumber}
                    </p>
                  </div>
                </div>

                <div className="flex-1 max-w-xs hidden md:block">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
                    <Input
                      type="text"
                      placeholder={t.searchAnother}
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      onKeyDown={handleKeyPress}
                      className="pl-9 h-10 bg-neutral-50 border-neutral-200 text-black text-sm rounded-lg"
                    />
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="shrink-0 text-neutral-500 hover:text-black hover:bg-neutral-100"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="max-w-4xl mx-auto space-y-4">
              {/* Package Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white border border-neutral-200 rounded-xl p-4 sm:p-5 shadow-sm"
              >
                <div className="flex flex-wrap gap-4 sm:gap-6 text-sm">
                  <div>
                    <p className="text-neutral-500 text-xs mb-0.5">{t.origin}</p>
                    <p className="text-black font-medium">{DEMO_TRACKING.origin}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 text-xs mb-0.5">{t.destination}</p>
                    <p className="text-black font-medium">{DEMO_TRACKING.destination}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 text-xs mb-0.5">{t.weight}</p>
                    <p className="text-black font-medium">{DEMO_TRACKING.weight}</p>
                  </div>
                  <div className="sm:ml-auto">
                    <p className="text-neutral-500 text-xs mb-0.5">{t.estimatedDelivery}</p>
                    <p className="text-yellow-600 font-bold">{DEMO_TRACKING.estimatedDelivery}</p>
                  </div>
                </div>
              </motion.div>

              {/* Timeline Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white border border-neutral-200 rounded-xl p-4 sm:p-5 shadow-sm"
              >
                <h3 className="text-sm font-semibold text-black mb-4 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-yellow-500" />
                  {t.trackingHistory}
                  <span className="text-xs text-neutral-400 font-normal">
                    ({DEMO_TRACKING.steps.length} {t.events})
                  </span>
                </h3>

                <div className="max-h-100 overflow-y-auto pr-2 -mr-2 custom-scrollbar-light">
                  <div className="space-y-0">
                    {DEMO_TRACKING.steps.map((step, index) => {
                      const isLast = index === DEMO_TRACKING.steps.length - 1;
                      const IconComponent = step.icon;

                      return (
                        <motion.div
                          key={step.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 + index * 0.1 }}
                          className="relative flex gap-3 pb-4 last:pb-0"
                        >
                          {!isLast && (
                            <div
                              className={`absolute left-4.5 top-10 w-0.5 h-[calc(100%-24px)] ${
                                step.status === "completed" ? "bg-yellow-500" : "bg-neutral-200"
                              }`}
                            />
                          )}

                          <div className="relative z-10 shrink-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center ${
                                step.status === "completed"
                                  ? "bg-yellow-500"
                                  : step.status === "current"
                                  ? "bg-white border-2 border-yellow-500"
                                  : "bg-neutral-100 border border-neutral-200"
                              }`}
                            >
                              <IconComponent
                                className={`h-4 w-4 ${
                                  step.status === "completed"
                                    ? "text-black"
                                    : step.status === "current"
                                    ? "text-yellow-600"
                                    : "text-neutral-400"
                                }`}
                              />
                            </div>
                            {step.status === "current" && (
                              <motion.div
                                className="absolute inset-0 rounded-full border-2 border-yellow-500"
                                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              />
                            )}
                          </div>

                          <div className="flex-1 min-w-0 pt-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
                              <div className="flex items-center gap-2 min-w-0">
                                <h4
                                  className={`font-medium text-sm truncate ${
                                    step.status === "pending" ? "text-neutral-400" : "text-black"
                                  }`}
                                >
                                  {step.title}
                                </h4>
                                {step.status === "current" && (
                                  <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] bg-yellow-100 text-yellow-700 font-medium">
                                    {t.current}
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-neutral-500 shrink-0">
                                {step.date} • {step.time}
                              </div>
                            </div>
                            <p className="text-xs text-neutral-500 mt-0.5 truncate">{step.location}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="md:hidden"
              >
                <Button
                  variant="outline"
                  onClick={handleClose}
                  className="w-full border-neutral-200 text-neutral-600 hover:bg-neutral-50"
                >
                  <Search className="h-4 w-4 mr-2" />
                  {t.searchAnotherPackage}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .custom-scrollbar-light::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar-light::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar-light::-webkit-scrollbar-thumb {
          background: #d4d4d4;
          border-radius: 2px;
        }
        .custom-scrollbar-light::-webkit-scrollbar-thumb:hover {
          background: #a3a3a3;
        }
      `}</style>
    </div>
  );
}
