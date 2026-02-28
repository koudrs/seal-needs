"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Package, Truck, MapPin, CheckCircle, Clock, Box, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Demo tracking data
const DEMO_TRACKING = {
  trackingNumber: "PRSPTY987654321",
  status: "in_transit",
  estimatedDelivery: "Hoy, 4:00 PM - 6:00 PM",
  origin: "Miami, FL",
  destination: "Ciudad de Panamá",
  weight: "2.5 kg",
  steps: [
    {
      id: 1,
      status: "completed",
      title: "Paquete recibido",
      location: "Centro de Distribución Miami",
      date: "Feb 26, 2026",
      time: "09:45 AM",
      icon: Box,
    },
    {
      id: 2,
      status: "completed",
      title: "En tránsito internacional",
      location: "Vuelo PA-507",
      date: "Feb 27, 2026",
      time: "02:30 PM",
      icon: Package,
    },
    {
      id: 3,
      status: "completed",
      title: "Llegó al país",
      location: "Aeropuerto Tocumen, Panamá",
      date: "Feb 27, 2026",
      time: "08:15 PM",
      icon: MapPin,
    },
    {
      id: 4,
      status: "current",
      title: "En camino de entrega",
      location: "Con driver: Carlos M.",
      date: "Feb 28, 2026",
      time: "10:30 AM",
      icon: Truck,
    },
    {
      id: 5,
      status: "pending",
      title: "Entregado",
      location: "Dirección del destinatario",
      date: "Feb 28, 2026",
      time: "Est. 4:00 PM",
      icon: CheckCircle,
    },
  ],
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut" as const,
    },
  },
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

export function TrackingHero() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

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
          /* ===== SEARCH VIEW - Centered ===== */
          <motion.div
            key="search"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -20 }}
            className="min-h-[calc(100vh-8rem)] flex flex-col items-center justify-center"
          >
            <motion.div variants={itemVariants} className="text-center max-w-2xl mx-auto">
              {/* Badge */}
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-950/50 border border-amber-700/50 mb-6 backdrop-blur-sm"
              >
                <Clock className="h-3.5 w-3.5 text-amber-500" />
                <span className="text-xs text-amber-400 font-medium">Seguimiento en tiempo real</span>
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={itemVariants}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight"
              >
                <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">
                  Rastrea
                </span>{" "}
                tu paquete
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={itemVariants}
                className="text-base sm:text-lg text-neutral-300 mb-8"
              >
                Ingresa tu número de seguimiento para ver el estado de tu envío
              </motion.p>

              {/* Search Box */}
              <motion.div variants={itemVariants} className="w-full">
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
                    <Input
                      type="text"
                      placeholder="Ej: PRSPTY987654321"
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      onKeyDown={handleKeyPress}
                      className="pl-12 h-14 bg-neutral-900/80 backdrop-blur-sm border-neutral-700 text-white placeholder:text-neutral-500 focus:border-amber-500 focus:ring-amber-500/20 text-lg rounded-xl"
                    />
                  </div>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      size="lg"
                      onClick={handleSearch}
                      disabled={isSearching}
                      className="w-full sm:w-auto h-14 px-8 bg-linear-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black font-semibold text-lg rounded-xl shadow-lg shadow-amber-500/20"
                    >
                      {isSearching ? (
                        <div className="flex items-center gap-2">
                          <motion.div
                            className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          />
                          Buscando...
                        </div>
                      ) : (
                        <>
                          Rastrear
                          <ArrowRight className="h-5 w-5 ml-2" />
                        </>
                      )}
                    </Button>
                  </motion.div>
                </div>

                {/* Demo link */}
                <motion.button
                  variants={itemVariants}
                  onClick={() => {
                    setTrackingNumber("PRSPTY987654321");
                    setIsSearching(true);
                    setTimeout(() => {
                      setIsSearching(false);
                      setShowResult(true);
                    }, 1000);
                  }}
                  className="mt-4 text-sm text-neutral-500 hover:text-amber-500 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  ¿Sin número? <span className="underline">Ver demo</span>
                </motion.button>
              </motion.div>
            </motion.div>
          </motion.div>
        ) : (
          /* ===== RESULTS VIEW - Scrollable ===== */
          <motion.div
            key="result"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="pt-20 pb-8 min-h-screen"
          >
            {/* Sticky header with search and close */}
            <div className="sticky top-16 z-30 bg-black/80 backdrop-blur-xl -mx-4 px-4 sm:-mx-6 sm:px-6 py-4 mb-6 border-b border-neutral-800/50">
              <div className="max-w-4xl mx-auto flex items-center gap-4">
                <div className="flex-1 flex items-center gap-3">
                  <div className="hidden sm:flex w-10 h-10 rounded-full bg-amber-500 items-center justify-center shrink-0">
                    <Package className="h-5 w-5 text-black" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-neutral-500">Rastreando</p>
                    <p className="text-sm sm:text-base font-bold text-amber-500 font-mono truncate">
                      {DEMO_TRACKING.trackingNumber}
                    </p>
                  </div>
                </div>

                {/* New search input */}
                <div className="flex-1 max-w-xs hidden md:block">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500" />
                    <Input
                      type="text"
                      placeholder="Buscar otro..."
                      value={trackingNumber}
                      onChange={(e) => setTrackingNumber(e.target.value)}
                      onKeyDown={handleKeyPress}
                      className="pl-9 h-10 bg-neutral-900/80 border-neutral-700 text-white text-sm rounded-lg"
                    />
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleClose}
                  className="shrink-0 text-neutral-400 hover:text-white hover:bg-neutral-800"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Results content */}
            <div className="max-w-4xl mx-auto space-y-4">
              {/* Package Info Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-xl p-4 sm:p-5"
              >
                <div className="flex flex-wrap gap-4 sm:gap-6 text-sm">
                  <div>
                    <p className="text-neutral-500 text-xs mb-0.5">Origen</p>
                    <p className="text-white font-medium">{DEMO_TRACKING.origin}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 text-xs mb-0.5">Destino</p>
                    <p className="text-white font-medium">{DEMO_TRACKING.destination}</p>
                  </div>
                  <div>
                    <p className="text-neutral-500 text-xs mb-0.5">Peso</p>
                    <p className="text-white font-medium">{DEMO_TRACKING.weight}</p>
                  </div>
                  <div className="sm:ml-auto">
                    <p className="text-neutral-500 text-xs mb-0.5">Entrega estimada</p>
                    <p className="text-amber-500 font-bold">{DEMO_TRACKING.estimatedDelivery}</p>
                  </div>
                </div>
              </motion.div>

              {/* Timeline Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-neutral-900/60 backdrop-blur-sm border border-neutral-800 rounded-xl p-4 sm:p-5"
              >
                <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-amber-500" />
                  Historial de seguimiento
                  <span className="text-xs text-neutral-500 font-normal">
                    ({DEMO_TRACKING.steps.length} eventos)
                  </span>
                </h3>

                {/* Scrollable timeline */}
                <div className="max-h-100 overflow-y-auto pr-2 -mr-2 custom-scrollbar">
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
                          {/* Timeline line */}
                          {!isLast && (
                            <div
                              className={`absolute left-4.5 top-10 w-0.5 h-[calc(100%-24px)] ${
                                step.status === "completed" ? "bg-amber-500" : "bg-neutral-700"
                              }`}
                            />
                          )}

                          {/* Icon */}
                          <div className="relative z-10 shrink-0">
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center ${
                                step.status === "completed"
                                  ? "bg-amber-500"
                                  : step.status === "current"
                                  ? "bg-amber-950 border-2 border-amber-500"
                                  : "bg-neutral-800 border border-neutral-700"
                              }`}
                            >
                              <IconComponent
                                className={`h-4 w-4 ${
                                  step.status === "completed"
                                    ? "text-black"
                                    : step.status === "current"
                                    ? "text-amber-500"
                                    : "text-neutral-500"
                                }`}
                              />
                            </div>
                            {step.status === "current" && (
                              <motion.div
                                className="absolute inset-0 rounded-full border-2 border-amber-500"
                                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0, 0.5] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              />
                            )}
                          </div>

                          {/* Content */}
                          <div className="flex-1 min-w-0 pt-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-0.5">
                              <div className="flex items-center gap-2 min-w-0">
                                <h4
                                  className={`font-medium text-sm truncate ${
                                    step.status === "pending" ? "text-neutral-500" : "text-white"
                                  }`}
                                >
                                  {step.title}
                                </h4>
                                {step.status === "current" && (
                                  <span className="shrink-0 px-1.5 py-0.5 rounded text-[10px] bg-amber-950/50 text-amber-500 border border-amber-800/50">
                                    Actual
                                  </span>
                                )}
                              </div>
                              <div className="text-xs text-neutral-500 shrink-0">
                                {step.date} • {step.time}
                              </div>
                            </div>
                            <p className="text-xs text-neutral-400 mt-0.5 truncate">{step.location}</p>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </motion.div>

              {/* Mobile: New search button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="md:hidden"
              >
                <Button
                  variant="outline"
                  onClick={handleClose}
                  className="w-full border-neutral-700 text-neutral-300 hover:bg-neutral-800"
                >
                  <Search className="h-4 w-4 mr-2" />
                  Buscar otro paquete
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Custom scrollbar styles */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #404040;
          border-radius: 2px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #525252;
        }
      `}</style>
    </div>
  );
}
