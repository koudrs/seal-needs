"use client";

import { motion } from "framer-motion";
import { Globe } from "lucide-react";

interface LanguageSwitcherProps {
  locale: string;
  onLocaleChange: (locale: string) => void;
}

export function LanguageSwitcher({ locale, onLocaleChange }: LanguageSwitcherProps) {
  return (
    <div className="flex items-center gap-1 bg-neutral-100 rounded-full p-1">
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => onLocaleChange("es")}
        className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
          locale === "es"
            ? "bg-yellow-500 text-black"
            : "text-neutral-500 hover:text-black"
        }`}
      >
        ES
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={() => onLocaleChange("en")}
        className={`px-3 py-1.5 text-sm font-medium rounded-full transition-all ${
          locale === "en"
            ? "bg-yellow-500 text-black"
            : "text-neutral-500 hover:text-black"
        }`}
      >
        EN
      </motion.button>
    </div>
  );
}
