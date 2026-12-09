"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Phone, Star, ShieldCheck } from "lucide-react";
import { contact } from "@/config/contact";
import { content } from "@/config/content";

export default function Hero() {
  const phoneHref = `tel:${contact.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <section
      id="home"
      className="scroll-mt-20 relative bg-[#FBF6EE] editorial-grain pt-26 pb-16 md:pt-32 md:pb-24 overflow-x-clip border-b border-[#111C2D]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Editorial copy column */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#D95B16]/25 bg-[#FFFDF9] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#BA4A0E] shadow-xs mb-6"
            >
              <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
              <span>South Austin &middot; Driveway Mobile Grooming</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="font-[var(--font-display)] text-[2.65rem] sm:text-6xl lg:text-[4.25rem] xl:text-[4.75rem] font-medium leading-[1.04] tracking-[-0.028em] text-[#111C2D] mb-5"
            >
              <span className="block">Grooming without</span>
              <span className="block text-[#D95B16] italic font-normal">
                the car ride.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.14 }}
              className="text-base sm:text-lg text-[#3B4758] max-w-lg leading-relaxed mb-8"
            >
              {content.hero.description}
            </motion.p>

            {/* Primary CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-9"
            >
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#D95B16] hover:bg-[#BA4A0E] text-white px-7 py-4 text-base font-semibold shadow-[0_10px_28px_rgba(217,91,22,0.28)] hover:shadow-[0_14px_32px_rgba(186,74,14,0.34)] transition-all duration-200"
              >
                <span>Book an Appointment</span>
                <ArrowRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111C2D]/18 bg-[#FFFDF9] hover:border-[#D95B16]/50 hover:text-[#BA4A0E] text-[#111C2D] px-6 py-4 text-sm font-semibold transition-colors"
              >
                <Phone className="size-4 text-[#D95B16]" aria-hidden="true" />
                <span>{contact.phone}</span>
              </a>
            </motion.div>

            {/* Immediate above-the-fold trust strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="w-full max-w-lg border-t border-[#111C2D]/12 pt-5 grid grid-cols-2 sm:grid-cols-3 gap-4"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D95B16] mb-0.5">
                  <Star className="size-4 fill-[#D95B16]" aria-hidden="true" />
                  <span className="text-sm font-bold text-[#111C2D]">5.0 Rated</span>
                </div>
                <p className="text-xs text-[#526072]">South Austin neighbors</p>
              </div>
              <div>
                <div className="flex items-center gap-1 text-[#2D6351] mb-0.5">
                  <ShieldCheck className="size-4" aria-hidden="true" />
                  <span className="text-sm font-bold text-[#111C2D]">1-on-1 Only</span>
                </div>
                <p className="text-xs text-[#526072]">Zero cages or waiting</p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-sm font-bold text-[#111C2D] mb-0.5">Starting at $55</p>
                <p className="text-xs text-[#526072]">Same-week openings</p>
              </div>
            </motion.div>
          </div>

          {/* Editorial photo composition (visible on mobile + desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              {/* Warm architectural backdrop mat */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-4 -right-4 bottom-8 left-8 rounded-[2rem] bg-[#F3E9DB] border border-[#111C2D]/8"
              />

              {/* Primary photo frame */}
              <div className="relative rounded-[1.75rem] overflow-hidden aspect-[4/3] sm:aspect-[5/4] bg-[#F3E9DB] border border-[#111C2D]/12 shadow-[0_24px_60px_rgba(17,28,45,0.14)]">
                <Image
                  src="/images/dog in van.png"
                  alt="Calm, freshly groomed dog inside the Bubble Paws mobile grooming studio"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111C2D]/70 via-[#111C2D]/15 to-transparent p-5 sm:p-6">
                  <p className="font-[var(--font-accent)] text-xl sm:text-2xl text-[#FFFDF9] leading-tight">
                    Calm, quiet &amp; parked right outside your front door
                  </p>
                </div>
              </div>

              {/* Secondary inset studio peek card on sm+ */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-7 sm:-left-6 bg-[#FFFDF9] rounded-2xl border border-[#111C2D]/12 p-3 shadow-[0_14px_36px_rgba(17,28,45,0.12)] flex items-center gap-3.5 max-w-xs">
                <div className="relative size-14 shrink-0 rounded-xl overflow-hidden bg-[#F3E9DB]">
                  <Image
                    src="/images/van.png"
                    alt="Bubble Paws self-contained mobile grooming van"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#2D6351]">
                    Self-Contained Studio
                  </p>
                  <p className="text-xs text-[#3B4758] leading-snug mt-0.5">
                    Warm water, quiet dryers &amp; A/C onboard — no hookups needed.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
