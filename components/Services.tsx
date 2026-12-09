"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Scissors, Droplets, Heart, Sparkles, Wind, ArrowUpRight } from "lucide-react";
import { services } from "@/config/services";
import { pricing } from "@/config/pricing";

const icons = [Scissors, Droplets, Heart, Sparkles, Wind];

const SERVICE_META: Record<string, { slug: string; price?: number; duration?: string }> = {
  "Full Groom": {
    slug: "full-groom",
    price: pricing.find((p) => p.name === "Full Groom")?.price,
    duration: pricing.find((p) => p.name === "Full Groom")?.duration,
  },
  "Bath & Brush": {
    slug: "bath-brush",
    price: pricing.find((p) => p.name === "Bath & Brush")?.price,
    duration: pricing.find((p) => p.name === "Bath & Brush")?.duration,
  },
  "Nail Trim": {
    slug: "nail-trim",
    price: pricing.find((p) => p.name === "Nail Trim Only")?.price,
    duration: pricing.find((p) => p.name === "Nail Trim Only")?.duration,
  },
  "Teeth Brushing": {
    slug: "teeth-brushing",
    price: pricing.find((p) => p.name === "Teeth Brushing")?.price,
    duration: pricing.find((p) => p.name === "Teeth Brushing")?.duration,
  },
  "De-shed Treatment": {
    slug: "de-shed",
    price: pricing.find((p) => p.name === "De-shed Treatment")?.price,
    duration: pricing.find((p) => p.name === "De-shed Treatment")?.duration,
  },
};

function selectServiceAndScroll(slug: string) {
  window.history.replaceState(null, "", `?service=${slug}#contact`);
  window.dispatchEvent(
    new CustomEvent("bubblepaws:prefill", { detail: { serviceSlug: slug } })
  );
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
}

export default function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-[#FFFDF9] py-18 md:py-28 border-b border-[#111C2D]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left sticky editorial intro + studio photo */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:sticky lg:top-26 flex flex-col gap-6"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D95B16] mb-3">
                02 &middot; What We Do
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-[#111C2D] mb-4">
                Our Services
              </h2>
              <p className="text-base md:text-lg text-[#526072] leading-relaxed max-w-md">
                Every service happens one-on-one inside our quiet, fully equipped
                mobile studio. We bring warm water, gentle products, and patience
                — you just open the front door.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden border border-[#111C2D]/12 bg-[#FBF6EE]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/van.png"
                  alt="Bubble Paws mobile grooming van parked in South Austin"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="px-5 py-4 flex items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#3B4758]">
                  <span className="font-semibold text-[#111C2D]">Sanitized between every pup.</span>{" "}
                  Hypoallergenic shampoos &amp; low-noise dryers standard.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right numbered service ledger */}
          <div className="lg:col-span-7 divide-y divide-[#111C2D]/12 border-t border-b border-[#111C2D]/12">
            {services.map((service, index) => {
              const Icon = icons[index % icons.length];
              const meta = SERVICE_META[service.name];
              const chapter = String(index + 1).padStart(2, "0");

              return (
                <motion.div
                  key={service.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group py-6 sm:py-7 px-3 sm:px-4 -mx-3 sm:-mx-4 rounded-xl transition-colors duration-200 hover:bg-[#FBF6EE]"
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span className="hidden sm:inline-block pt-1 font-[var(--font-display)] text-sm font-medium text-[#D95B16] w-7 shrink-0">
                      {chapter}
                    </span>

                    <div className="shrink-0 size-11 rounded-xl bg-[#FDECE1] text-[#D95B16] flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                      <Icon className="size-5" aria-hidden="true" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1.5">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#111C2D]">
                          {service.name}
                        </h3>
                        {meta?.price !== undefined && (
                          <span className="text-sm font-semibold text-[#111C2D]">
                            From ${meta.price}
                            {meta.duration ? (
                              <span className="font-normal text-[#526072]">
                                {" "}
                                &middot; {meta.duration}
                              </span>
                            ) : null}
                          </span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base text-[#526072] leading-relaxed mb-3">
                        {service.description}
                      </p>

                      {meta && (
                        <button
                          type="button"
                          onClick={() => selectServiceAndScroll(meta.slug)}
                          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-[#BA4A0E] hover:text-[#111C2D] transition-colors cursor-pointer"
                        >
                          <span>Request this service</span>
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
