"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useSpring, useTransform } from "framer-motion";
import { Package, Truck, Users, MapPin } from "lucide-react";
import type { Summary } from "@/lib/types";

interface StatsSectionProps {
  summary: Summary;
}

function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hasAnimated, setHasAnimated] = useState(false);

  const spring = useSpring(0, {
    stiffness: 50,
    damping: 30,
    duration: duration * 1000,
  });

  const display = useTransform(spring, (current) =>
    new Intl.NumberFormat("es-PA").format(Math.round(current))
  );

  useEffect(() => {
    if (isInView && !hasAnimated) {
      spring.set(value);
      setHasAnimated(true);
    }
  }, [isInView, value, spring, hasAnimated]);

  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const unsubscribe = display.on("change", (v) => setDisplayValue(v));
    return () => unsubscribe();
  }, [display]);

  return <span ref={ref}>{displayValue}</span>;
}

export function StatsSection({ summary }: StatsSectionProps) {
  const stats = [
    {
      icon: Package,
      value: summary.total_packages,
      label: "Paquetes Entregados",
      suffix: "",
    },
    {
      icon: MapPin,
      value: 10,
      label: "Provincias",
      suffix: "",
    },
    {
      icon: Users,
      value: summary.total_drivers,
      label: "Drivers Activos",
      suffix: "",
    },
    {
      icon: Truck,
      value: summary.total_trips,
      label: "Viajes Completados",
      suffix: "",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut" as const,
      },
    },
  };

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
          Resultados que{" "}
          <span className="text-transparent bg-clip-text bg-linear-to-r from-amber-400 to-amber-600">
            hablan
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-neutral-400 text-base sm:text-lg max-w-xl mx-auto"
        >
          {summary.months_count} meses de operación con crecimiento constante
        </motion.p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-4xl mx-auto"
      >
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            whileHover={{
              y: -8,
              transition: { duration: 0.3 }
            }}
            className="relative group text-center p-4 sm:p-6 rounded-2xl bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 hover:border-amber-800/30 transition-all duration-300 overflow-hidden"
          >
            {/* Gradient glow on hover */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-linear-to-br from-amber-500/10 to-transparent pointer-events-none"
            />

            <motion.div
              whileHover={{ scale: 1.1, rotate: -5 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-neutral-800/80 flex items-center justify-center mx-auto mb-3 sm:mb-4 group-hover:bg-amber-950/50 transition-colors"
            >
              <stat.icon className="h-5 w-5 sm:h-6 sm:w-6 text-amber-500" />
            </motion.div>

            <p className="relative text-2xl sm:text-3xl md:text-4xl font-bold text-amber-500 tabular-nums mb-1">
              <AnimatedCounter value={stat.value} duration={2 + index * 0.3} />
              {stat.suffix}
            </p>
            <p className="relative text-xs sm:text-sm text-neutral-500">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Decorative elements */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 0.5 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 pointer-events-none"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-amber-950/20 via-transparent to-transparent rounded-full blur-3xl" />
      </motion.div>
    </div>
  );
}
