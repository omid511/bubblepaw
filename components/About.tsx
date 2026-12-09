"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, PawPrint } from "lucide-react";
import { content } from "@/config/content";

const { title, story, barnabyIntro } = content.about;

export default function About() {
  const paragraphs = story.split("\n\n");

  return (
    <section
      id="about"
      className="scroll-mt-20 bg-[#FBF6EE] py-18 md:py-28 border-b border-[#111C2D]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          {/* Editorial portrait */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-[1.75rem] overflow-hidden aspect-[4/5] bg-[#F3E9DB] border border-[#111C2D]/12 shadow-[0_20px_50px_rgba(17,28,45,0.12)]">
              <Image
                src="/images/woman and van.png"
                alt="Bubble Paws founder standing with the South Austin mobile grooming van"
                fill
                className="object-cover"
              />
            </div>

            {/* Clean editorial stat card — zero decorative clutter */}
            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:-right-5 bg-[#111C2D] text-[#FBF6EE] rounded-2xl px-6 py-4 shadow-[0_14px_34px_rgba(17,28,45,0.22)] flex items-center gap-5 sm:max-w-[260px]">
              <div>
                <p className="font-[var(--font-display)] text-3xl font-medium leading-none text-[#FDECE1]">
                  4+
                </p>
                <p className="text-xs text-[#FBF6EE]/75 mt-1">
                  Years serving South Austin
                </p>
              </div>
              <div className="h-9 w-px bg-white/15" aria-hidden="true" />
              <div>
                <p className="font-[var(--font-display)] text-3xl font-medium leading-none text-[#FDECE1]">
                  500+
                </p>
                <p className="text-xs text-[#FBF6EE]/75 mt-1">
                  Happy neighborhood pups
                </p>
              </div>
            </div>
          </motion.div>

          {/* Personal Story */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            viewport={{ once: true, margin: "-60px" }}
            className="lg:col-span-7 flex flex-col gap-6 lg:pl-4"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D95B16] mb-3">
                01 &middot; Our Story
              </p>
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-[#111C2D]">
                {title}
              </h2>
            </div>

            {/* Lead paragraph styled with editorial pull-quote accent */}
            <div className="space-y-4 text-[#3B4758] text-base md:text-[1.0625rem] leading-relaxed">
              {paragraphs.map((p, i) => (
                <p
                  key={i}
                  className={
                    i === 0
                      ? "text-[#111C2D] text-lg md:text-xl font-[var(--font-display)] leading-relaxed border-l-2 border-[#D95B16] pl-5"
                      : ""
                  }
                >
                  {p}
                </p>
              ))}
            </div>

            {/* Barnaby editorial note card */}
            <div className="mt-2 rounded-2xl bg-[#FFFDF9] border border-[#111C2D]/12 p-5 sm:p-6 shadow-xs">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FDECE1] text-[#D95B16]">
                  <PawPrint className="size-5" aria-hidden="true" />
                </div>
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-[#111C2D] text-base">
                      Meet Barnaby
                    </h3>
                    <span className="font-[var(--font-accent)] text-lg text-[#BA4A0E] leading-none">
                      Chief Morale Officer
                    </span>
                  </div>
                  <p className="text-sm text-[#526072] leading-relaxed">
                    {barnabyIntro}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-[#2D6351]">
              <Heart className="size-4 shrink-0" aria-hidden="true" />
              <span>
                Same dedicated groomer every visit — your dog builds a real friendship, not anxiety.
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
