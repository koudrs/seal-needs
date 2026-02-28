"use client";

import { motion } from "framer-motion";
import { Shield, Zap, RefreshCw, Clock, Award, MapPin } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Seguridad Total",
    description: "Entrega segura con verificación en cada paso del proceso de envío.",
    gradient: "from-emerald-500/20 to-emerald-500/5",
    iconColor: "text-emerald-500",
    borderColor: "group-hover:border-emerald-500/30",
  },
  {
    icon: Zap,
    title: "Entrega Express",
    description: "Entregas rápidas y eficientes con rutas optimizadas.",
    gradient: "from-amber-500/20 to-amber-500/5",
    iconColor: "text-amber-500",
    borderColor: "group-hover:border-amber-500/30",
  },
  {
    icon: RefreshCw,
    title: "Rastreo en Tiempo Real",
    description: "Tecnología avanzada para el control total de tus envíos.",
    gradient: "from-blue-500/20 to-blue-500/5",
    iconColor: "text-blue-500",
    borderColor: "group-hover:border-blue-500/30",
  },
  {
    icon: MapPin,
    title: "Cobertura Nacional",
    description: "Presencia en las 10 provincias de Panamá.",
    gradient: "from-purple-500/20 to-purple-500/5",
    iconColor: "text-purple-500",
    borderColor: "group-hover:border-purple-500/30",
  },
  {
    icon: Clock,
    title: "Soporte 24/7",
    description: "Equipo disponible las 24 horas para resolver cualquier situación.",
    gradient: "from-rose-500/20 to-rose-500/5",
    iconColor: "text-rose-500",
    borderColor: "group-hover:border-rose-500/30",
  },
  {
    icon: Award,
    title: "Cumplimiento Garantizado",
    description: "Entregas exactas en tiempo y forma.",
    gradient: "from-cyan-500/20 to-cyan-500/5",
    iconColor: "text-cyan-500",
    borderColor: "group-hover:border-cyan-500/30",
  },
];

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

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut" as const,
    },
  },
};

export function FeaturesGrid() {
  return (
    <div className="container mx-auto px-4 sm:px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10 sm:mb-12"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4"
        >
          ¿Por qué elegir{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">
            PRS
          </span>
          ?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-neutral-400 text-base sm:text-lg max-w-2xl mx-auto px-4"
        >
          Somos una empresa especializada en transporte y entrega de paquetes para operaciones logísticas empresariales
        </motion.p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto"
      >
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            variants={itemVariants}
            whileHover={{
              y: -8,
              transition: { duration: 0.3 }
            }}
            className={`group relative p-5 sm:p-6 rounded-2xl bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 ${feature.borderColor} transition-all duration-300 overflow-hidden`}
          >
            {/* Gradient background on hover */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className={`absolute inset-0 bg-linear-to-br ${feature.gradient} pointer-events-none`}
            />

            <div className="relative">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400 }}
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-neutral-800/80 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-neutral-800 transition-colors`}
              >
                <feature.icon className={`h-5 w-5 sm:h-6 sm:w-6 ${feature.iconColor}`} />
              </motion.div>
              <h3 className="text-base sm:text-lg font-semibold text-white mb-1.5 sm:mb-2 group-hover:text-white transition-colors">
                {feature.title}
              </h3>
              <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
