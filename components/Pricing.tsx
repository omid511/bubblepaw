"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Sparkles, Wind, ChevronDown, ArrowRight } from "lucide-react";
import { pricing } from "@/config/pricing";
import { cn } from "@/lib/utils";

const mainServices = pricing.filter(
  (p) => !p.name.startsWith("Teeth") && !p.name.startsWith("De-shed")
);
const addOns = pricing.filter(
  (p) => p.name.startsWith("Teeth") || p.name.startsWith("De-shed")
);

const ADDON_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "Teeth Brushing": Sparkles,
  "De-shed Treatment": Wind,
};

const SERVICE_SLUGS: Record<string, string> = {
  "Full Groom": "full-groom",
  "Bath & Brush": "bath-brush",
  "Nail Trim Only": "nail-trim",
  "Teeth Brushing": "teeth-brushing",
  "De-shed Treatment": "de-shed",
};

const SIZE_TIERS = [
  {
    id: "Small (under 20 lbs)",
    label: "Small",
    weight: "Under 20 lbs",
    bump: { "Full Groom": 0, "Bath & Brush": 0, "Nail Trim Only": 0 },
  },
  {
    id: "Medium (20-50 lbs)",
    label: "Medium",
    weight: "20–50 lbs",
    bump: { "Full Groom": 15, "Bath & Brush": 10, "Nail Trim Only": 0 },
  },
  {
    id: "Large (50+ lbs)",
    label: "Large",
    weight: "50+ lbs",
    bump: { "Full Groom": 35, "Bath & Brush": 25, "Nail Trim Only": 5 },
  },
] as const;

const FAQ_ITEMS = [
  {
    q: "Do you need my water hose or electrical outlet?",
    a: "Nope! Our van is 100% self-contained with its own warm water tank, generator, climate control, and gray-water recovery. We just need a safe place to park near your home.",
  },
  {
    q: "What if my dog is anxious, senior, or a nervous rescue?",
    a: "That's why Bubble Paws exists. Because every appointment is strictly one-on-one with zero other dogs barking or waiting in crates, we move at your dog's pace and take calm breaks whenever needed.",
  },
  {
    q: "What can change the final quote?",
    a: "Prices shown are starting rates based on coat size. Heavy matting, extra-thick double coats, or extra handling time are always discussed with you upfront before we ever pick up the scissors.",
  },
];

export default function Pricing() {
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeSize = SIZE_TIERS[selectedSizeIdx];

  const addOnTotal = addOns
    .filter((a) => selectedAddOns.includes(a.name))
    .reduce((sum, a) => sum + a.price, 0);

  function toggleAddOn(name: string) {
    setSelectedAddOns((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }

  function handleBook(serviceName: string) {
    const slug = SERVICE_SLUGS[serviceName] ?? "";
    const params = new URLSearchParams();
    if (slug) params.set("service", slug);
    params.set("size", activeSize.id);
    if (selectedAddOns.length > 0) {
      params.set("addons", selectedAddOns.join(", "));
    }
    window.history.replaceState(null, "", `?${params.toString()}#contact`);
    window.dispatchEvent(
      new CustomEvent("bubblepaws:prefill", {
        detail: {
          serviceSlug: slug,
          dogSize: activeSize.id,
          addons: selectedAddOns,
        },
      })
    );
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section
      id="pricing"
      className="scroll-mt-20 bg-[#F3E9DB] py-18 md:py-28 border-b border-[#111C2D]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section header + Interactive Size Estimator */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D95B16] mb-3">
              03 &middot; Pricing
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-[#111C2D] mb-4">
              Simple, honest pricing
            </h2>
            <p className="text-base md:text-lg text-[#3B4758] leading-relaxed">
              Every quote is confirmed upfront before we start. Choose your dog&apos;s
              size below to see estimated starting rates right away.
            </p>
          </div>

          {/* Interactive Size Tier Selector */}
          <div className="bg-[#FFFDF9] border border-[#111C2D]/12 rounded-2xl p-2 shadow-xs">
            <p className="sr-only">Select your dog size to estimate prices</p>
            <div
              role="radiogroup"
              aria-label="Dog size estimate selector"
              className="grid grid-cols-3 gap-1.5"
            >
              {SIZE_TIERS.map((tier, idx) => {
                const isSelected = idx === selectedSizeIdx;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedSizeIdx(idx)}
                    className={cn(
                      "rounded-xl px-4 py-2.5 text-left transition-all cursor-pointer",
                      isSelected
                        ? "bg-[#111C2D] text-[#FBF6EE] shadow-sm"
                        : "text-[#3B4758] hover:bg-[#F3E9DB]/70"
                    )}
                  >
                    <span className="block text-sm font-semibold leading-tight">
                      {tier.label}
                    </span>
                    <span
                      className={cn(
                        "block text-[11px] mt-0.5",
                        isSelected ? "text-[#FBF6EE]/75" : "text-[#526072]"
                      )}
                    >
                      {tier.weight}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Service tiers — clean consistent geometry, no SaaS neon glow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {mainServices.map((item, index) => {
            const isFeatured = index === 0;
            const sizeBump =
              activeSize.bump[item.name as keyof typeof activeSize.bump] ?? 0;
            const estimatedPrice = item.price + sizeBump + addOnTotal;

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={cn(
                  "rounded-2xl p-6 md:p-7 flex flex-col border transition-transform duration-200 hover:-translate-y-1",
                  isFeatured
                    ? "bg-[#111C2D] text-[#FBF6EE] border-[#111C2D] shadow-[0_18px_45px_rgba(17,28,45,0.18)]"
                    : "bg-[#FFFDF9] text-[#111C2D] border-[#111C2D]/12 shadow-xs"
                )}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="font-[var(--font-display)] text-2xl font-medium">
                    {item.name}
                  </h3>
                  {isFeatured && (
                    <span className="rounded-full bg-[#D95B16] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1">
                      Most Popular
                    </span>
                  )}
                </div>

                <p
                  className={cn(
                    "text-sm mb-5",
                    isFeatured ? "text-[#FBF6EE]/75" : "text-[#526072]"
                  )}
                >
                  {item.idealFor}
                </p>

                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-[var(--font-display)] text-4xl font-medium tracking-tight">
                    ${estimatedPrice}
                  </span>
                  <span
                    className={cn(
                      "text-xs font-medium",
                      isFeatured ? "text-[#FBF6EE]/70" : "text-[#526072]"
                    )}
                  >
                    est. starting ({activeSize.label.toLowerCase()}
                    {addOnTotal > 0 ? ` + add-ons` : ""})
                  </span>
                </div>

                <p
                  className={cn(
                    "text-xs mb-6 pb-5 border-b",
                    isFeatured
                      ? "text-[#FBF6EE]/65 border-white/12"
                      : "text-[#526072] border-[#111C2D]/10"
                  )}
                >
                  Typical visit: {item.duration} &middot; Base rate ${item.price}
                </p>

                <ul className="space-y-3 mb-7">
                  {item.included.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <Check
                        className={cn(
                          "size-4 mt-0.5 shrink-0",
                          isFeatured ? "text-[#F59E6C]" : "text-[#D95B16]"
                        )}
                        aria-hidden="true"
                      />
                      <span
                        className={cn(
                          "text-sm leading-snug",
                          isFeatured ? "text-[#FBF6EE]/90" : "text-[#3B4758]"
                        )}
                      >
                        {line}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`?service=${SERVICE_SLUGS[item.name] ?? ""}#contact`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleBook(item.name);
                  }}
                  className={cn(
                    "mt-auto inline-flex items-center justify-center gap-2 w-full rounded-full py-3.5 text-sm font-semibold transition-colors",
                    isFeatured
                      ? "bg-[#D95B16] hover:bg-[#BA4A0E] text-white"
                      : "bg-[#F3E9DB] hover:bg-[#111C2D] text-[#111C2D] hover:text-[#FBF6EE]"
                  )}
                >
                  <span>Book {item.name}</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Add-on Bar */}
        <div className="rounded-2xl bg-[#FFFDF9] border border-[#111C2D]/12 p-5 sm:p-6 mb-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#D95B16]">
                Optional Add-Ons
              </p>
              <p className="text-sm text-[#526072] mt-0.5">
                Tap to include an add-on in your estimate and booking request.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {addOns.map((item) => {
                const AddonIcon = ADDON_ICONS[item.name];
                const isActive = selectedAddOns.includes(item.name);
                return (
                  <button
                    key={item.name}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => toggleAddOn(item.name)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl px-4 py-3 border text-left transition-all cursor-pointer",
                      isActive
                        ? "bg-[#111C2D] border-[#111C2D] text-[#FBF6EE]"
                        : "bg-[#FBF6EE] border-[#111C2D]/12 text-[#111C2D] hover:border-[#D95B16]/50"
                    )}
                  >
                    <span
                      className={cn(
                        "size-8 rounded-lg flex items-center justify-center shrink-0",
                        isActive
                          ? "bg-[#D95B16] text-white"
                          : "bg-[#FFFDF9] text-[#D95B16]"
                      )}
                    >
                      {AddonIcon ? (
                        <AddonIcon className="size-4" aria-hidden="true" />
                      ) : (
                        <Check className="size-4" aria-hidden="true" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold leading-tight">
                        {item.name}
                      </p>
                      <p
                        className={cn(
                          "text-xs mt-0.5",
                          isActive ? "text-[#FBF6EE]/75" : "text-[#526072]"
                        )}
                      >
                        +${item.price} &middot; {item.duration}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Helpful first-timer FAQ accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
          <div className="lg:col-span-4">
            <h3 className="font-[var(--font-display)] text-2xl font-medium text-[#111C2D] mb-2">
              Good to know before we pull up
            </h3>
            <p className="text-sm text-[#526072] leading-relaxed">
              First time trying mobile grooming? Here are the three questions
              South Austin dog parents ask most.
            </p>
          </div>
          <div className="lg:col-span-8 divide-y divide-[#111C2D]/12 border-t border-b border-[#111C2D]/12">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 py-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-semibold text-[#111C2D]">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-4.5 shrink-0 text-[#D95B16] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-sm text-[#3B4758] leading-relaxed pr-8">
                          {faq.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
