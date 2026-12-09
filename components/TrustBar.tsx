"use client";

import { motion } from "framer-motion";
import { CalendarCheck2, Home, Sparkles } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: CalendarCheck2,
    title: "Pick a window that fits",
    detail: "Tell us your pup's breed, size, and vibe. We'll reply within 24 hours with same-week openings.",
  },
  {
    number: "02",
    icon: Home,
    title: "We pull into your driveway",
    detail: "Our climate-controlled studio brings warm water, gentle shampoo, and quiet dryers — zero hookups required.",
  },
  {
    number: "03",
    icon: Sparkles,
    title: "One-on-one spa, then home",
    detail: "No cages, no barking lobby, no car stress. Your dog steps right back into their own living room fresh and happy.",
  },
];

export default function TrustBar() {
  return (
    <section
      aria-label="How mobile grooming works"
      className="bg-[#FFFDF9] py-14 md:py-20 border-b border-[#111C2D]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D95B16] mb-2">
              How It Works
            </p>
            <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-medium tracking-tight text-[#111C2D]">
              Three steps to a calmer groom day.
            </h2>
          </div>
          <p className="text-sm text-[#526072] max-w-md">
            Designed around anxious rescues, senior dogs, and busy South Austin schedules.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="relative rounded-2xl bg-[#FBF6EE] border border-[#111C2D]/10 p-6 transition-colors hover:border-[#D95B16]/35"
              >
                <div className="flex items-center justify-between mb-5">
                  <span className="font-[var(--font-display)] text-2xl font-medium text-[#D95B16]">
                    {step.number}
                  </span>
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#FFFDF9] border border-[#111C2D]/10 text-[#111C2D]">
                    <Icon className="size-4.5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-[#111C2D] mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-[#526072] leading-relaxed">
                  {step.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
