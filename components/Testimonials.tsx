"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/config/testimonials";

export function Testimonials() {
  const [featured, ...others] = testimonials;

  return (
    <section
      id="testimonials"
      className="scroll-mt-20 bg-[#111C2D] text-[#FBF6EE] py-18 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 mb-12 border-b border-white/12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F59E6C] mb-3">
              04 &middot; Neighbor Notes
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-[#FBF6EE]">
              Trusted across South Austin
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-1" aria-label="5 out of 5 stars">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className="size-4 fill-[#F59E6C] text-[#F59E6C]"
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-sm text-[#FBF6EE]/75">
              5.0 average from local dog parents
            </span>
          </div>
        </div>

        {/* Asymmetric editorial testimonial spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Featured pull-quote review */}
          {featured && (
            <motion.figure
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 rounded-2xl bg-[#19283F] border border-white/10 p-7 sm:p-10"
            >
              <span
                aria-hidden="true"
                className="block font-[var(--font-display)] text-6xl leading-none text-[#F59E6C]/60 mb-2 select-none"
              >
                &ldquo;
              </span>
              <blockquote className="font-[var(--font-display)] text-xl sm:text-2xl lg:text-[1.65rem] font-normal leading-relaxed text-[#FFFDF9] mb-8">
                {featured.quote}
              </blockquote>
              <figcaption className="flex items-center justify-between flex-wrap gap-4 pt-5 border-t border-white/10">
                <div>
                  <p className="font-semibold text-[#FFFDF9]">{featured.name}</p>
                  <p className="text-sm text-[#FBF6EE]/70">{featured.dog}</p>
                </div>
                <div className="flex gap-0.5" aria-label="5 stars">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="size-4 fill-[#F59E6C] text-[#F59E6C]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </figcaption>
            </motion.figure>
          )}

          {/* Stacked neighbor reviews */}
          <div className="lg:col-span-5 divide-y divide-white/12">
            {others.map((t, i) => (
              <motion.figure
                key={t.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
                className={i === 0 ? "pb-8" : "pt-8"}
              >
                <div className="flex gap-0.5 mb-4" aria-label="5 stars">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="size-3.5 fill-[#F59E6C] text-[#F59E6C]"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <blockquote className="text-base text-[#FBF6EE]/90 leading-relaxed mb-5">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption>
                  <p className="font-semibold text-sm text-[#FFFDF9]">{t.name}</p>
                  <p className="text-xs text-[#FBF6EE]/65 mt-0.5">{t.dog}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
