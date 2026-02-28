"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Image from "next/image";

const HERO_IMAGES = [
  { src: "/image1.webp", alt: "Logistics warehouse" },
  { src: "/image2.webp", alt: "Delivery operations" },
  { src: "/image3.webp", alt: "Package handling" },
];

export function AnimatedBackground() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax effect
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  // Auto-rotate carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden">
      {/* Image Carousel with Parallax */}
      <motion.div style={{ opacity }} className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.5,
              ease: "easeInOut",
            }}
            className="absolute inset-0"
          >
            <motion.div style={{ y, scale }} className="absolute inset-0">
              <Image
                src={HERO_IMAGES[currentIndex].src}
                alt={HERO_IMAGES[currentIndex].alt}
                fill
                priority
                className="object-cover"
                sizes="100vw"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Light overlay for readability - white theme */}
      <div className="absolute inset-0 bg-white/80 z-10" />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-linear-to-b from-white/60 via-transparent to-white z-10" />
      <div className="absolute inset-0 bg-linear-to-r from-white/50 via-transparent to-white/50 z-10" />

      {/* Carousel indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-2">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === currentIndex
                ? "bg-yellow-500 w-8"
                : "bg-black/20 hover:bg-black/40"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Ambient glow - yellow */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-200 h-100 bg-yellow-400/10 rounded-full blur-3xl z-5"
      />
    </div>
  );
}
