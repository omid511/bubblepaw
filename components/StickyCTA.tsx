"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Phone } from "lucide-react";
import { contact } from "@/config/contact";

export function StickyCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => {
      const scrolledPastHero = window.scrollY > window.innerHeight * 0.65;
      const contactEl = document.getElementById("contact");
      let contactInView = false;
      if (contactEl) {
        const rect = contactEl.getBoundingClientRect();
        contactInView = rect.top < window.innerHeight * 0.85;
      }
      setIsVisible(scrolledPastHero && !contactInView);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  const phoneHref = `tel:${contact.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 18 }}
          transition={{ duration: 0.22 }}
          className="fixed bottom-4 inset-x-4 md:inset-x-auto md:bottom-6 md:right-6 z-40"
        >
          <div className="mx-auto max-w-md md:max-w-none flex items-center gap-2 rounded-full bg-[#111C2D]/95 backdrop-blur-md p-1.5 shadow-[0_14px_34px_rgba(17,28,45,0.28)] border border-white/10">
            <a
              href={phoneHref}
              aria-label={`Call Bubble Paws at ${contact.phone}`}
              className="md:hidden inline-flex items-center justify-center gap-1.5 rounded-full bg-white/10 text-[#FBF6EE] px-4 py-3 text-sm font-semibold hover:bg-white/20 transition-colors"
            >
              <Phone className="size-4 text-[#F59E6C]" aria-hidden="true" />
              <span>Call</span>
            </a>
            <a
              href="#contact"
              className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-[#D95B16] hover:bg-[#BA4A0E] text-white px-6 py-3 text-sm font-semibold transition-colors"
            >
              <Calendar className="size-4" aria-hidden="true" />
              <span>Book Now</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
