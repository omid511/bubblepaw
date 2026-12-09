"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Pause, Play, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GalleryLightbox, type GalleryImageItem } from "./GalleryLightbox";

const images: GalleryImageItem[] = [
  { src: "/images/1.png", name: "Max", breed: "Goldendoodle" },
  { src: "/images/2.png", name: "Bella", breed: "Yorkshire Terrier" },
  { src: "/images/3.png", name: "Charlie", breed: "Labrador Retriever" },
  { src: "/images/4.png", name: "Luna", breed: "Australian Shepherd" },
  { src: "/images/5.png", name: "Cooper", breed: "Standard Poodle" },
  { src: "/images/6.png", name: "Daisy", breed: "Shih Tzu" },
];

const allImages = [...images, ...images];

export default function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const isHovered = useRef(false);
  const prefersReduced = useRef(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const didDrag = useRef(false);
  const startX = useRef(0);
  const totalDrag = useRef(0);
  const dragOffset = useRef(0);
  const animOffset = useRef(0);
  const animFrame = useRef<number>(0);

  const updatePosition = useCallback(() => {
    if (!trackRef.current) return;
    const trackWidth = trackRef.current.scrollWidth / 2;
    if (trackWidth > 0) {
      let combined = animOffset.current + dragOffset.current;
      while (combined <= -trackWidth) combined += trackWidth;
      while (combined > 0) combined -= trackWidth;
      animOffset.current = combined - dragOffset.current;
    }
    trackRef.current.style.transform = `translateX(${animOffset.current + dragOffset.current}px)`;
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    prefersReduced.current = mq.matches;
    const onChange = (e: MediaQueryListEvent) => {
      prefersReduced.current = e.matches;
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    let lastTime = performance.now();

    function tick(now: number) {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (
        !isDragging.current &&
        !isHovered.current &&
        !isPaused &&
        !prefersReduced.current &&
        trackRef.current
      ) {
        animOffset.current -= 34 * dt;
        updatePosition();
      }
      animFrame.current = requestAnimationFrame(tick);
    }

    animFrame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animFrame.current);
  }, [isPaused, updatePosition]);

  function stepCarousel(direction: -1 | 1) {
    animOffset.current -= direction * 340;
    updatePosition();
  }

  function handlePointerDown(e: React.PointerEvent) {
    if (!wrapperRef.current) return;
    isDragging.current = true;
    didDrag.current = false;
    totalDrag.current = 0;
    startX.current = e.clientX;
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e: React.PointerEvent) {
    if (!isDragging.current) return;
    const delta = e.clientX - startX.current;
    startX.current = e.clientX;
    dragOffset.current += delta;
    totalDrag.current += Math.abs(delta);
    updatePosition();
  }

  function handlePointerUp() {
    isDragging.current = false;
    if (totalDrag.current > 5) {
      didDrag.current = true;
      setTimeout(() => {
        didDrag.current = false;
      }, 60);
    }
  }

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex % images.length] : null;

  return (
    <section
      id="gallery"
      className="scroll-mt-20 bg-[#FBF6EE] py-18 md:py-28 overflow-hidden border-b border-[#111C2D]/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D95B16] mb-3">
              05 &middot; See the Difference
            </p>
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-medium tracking-[-0.02em] text-[#111C2D] mb-3">
              Before &amp; after
            </h2>
            <p className="text-base text-[#526072] max-w-lg">
              Real transformations from real South Austin driveway appointments.
              Click any photo to inspect up close.
            </p>
          </div>

          {/* Explicit user gallery controls */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => stepCarousel(-1)}
              aria-label="Scroll gallery left"
              className="flex size-10 items-center justify-center rounded-full border border-[#111C2D]/15 bg-[#FFFDF9] text-[#111C2D] hover:border-[#D95B16]/50 hover:text-[#D95B16] transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-4.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Resume gallery scroll" : "Pause gallery scroll"}
              aria-pressed={isPaused}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#111C2D]/15 bg-[#FFFDF9] px-4 h-10 text-xs font-semibold text-[#111C2D] hover:border-[#D95B16]/50 hover:text-[#D95B16] transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="size-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="size-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => stepCarousel(1)}
              aria-label="Scroll gallery right"
              className="flex size-10 items-center justify-center rounded-full border border-[#111C2D]/15 bg-[#FFFDF9] text-[#111C2D] hover:border-[#D95B16]/50 hover:text-[#D95B16] transition-colors cursor-pointer"
            >
              <ChevronRight className="size-4.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        onMouseEnter={() => {
          isHovered.current = true;
        }}
        onMouseLeave={() => {
          isHovered.current = false;
        }}
        className="relative overflow-hidden"
      >
        <div
          ref={wrapperRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="cursor-grab active:cursor-grabbing select-none"
        >
          <div ref={trackRef} className="gallery-track py-3">
            {allImages.map((img, i) => (
              <div
                key={`${img.name}-${i}`}
                role="button"
                tabIndex={i < images.length ? 0 : -1}
                aria-label={`View ${img.name}, ${img.breed} before and after photo`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex(i % images.length);
                  }
                }}
                onClick={() => {
                  if (!didDrag.current) setSelectedIndex(i % images.length);
                }}
                className="shrink-0 group focus-visible:outline-2 focus-visible:outline-[#D95B16] rounded-2xl"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#FFFDF9] border border-[#111C2D]/12 shadow-[0_10px_30px_rgba(17,28,45,0.08)] group-hover:shadow-[0_16px_42px_rgba(17,28,45,0.14)] transition-shadow">
                  <div className="relative overflow-hidden">
                    <Image
                      src={img.src}
                      alt={`${img.name} before and after grooming`}
                      width={560}
                      height={320}
                      className="h-[200px] sm:h-[260px] md:h-[320px] w-auto max-w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      draggable={false}
                    />
                    <span className="absolute top-3 left-3 bg-[#111C2D]/78 backdrop-blur-xs text-[#FBF6EE] text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      Before
                    </span>
                    <span className="absolute top-3 right-3 bg-[#D95B16]/90 backdrop-blur-xs text-white text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      After
                    </span>
                  </div>

                  <div className="px-4 py-3.5 flex items-center justify-between gap-4 bg-[#FFFDF9]">
                    <div>
                      <p className="font-semibold text-[#111C2D] text-base leading-tight">
                        {img.name}
                      </p>
                      <p className="text-xs text-[#526072] mt-0.5">{img.breed}</p>
                    </div>
                    <span className="flex size-8 items-center justify-center rounded-full bg-[#FBF6EE] text-[#526072] group-hover:bg-[#FDECE1] group-hover:text-[#D95B16] transition-colors">
                      <Expand className="size-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 md:w-20 bg-gradient-to-r from-[#FBF6EE] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 md:w-20 bg-gradient-to-l from-[#FBF6EE] to-transparent z-10"
        />
      </motion.div>

      <GalleryLightbox
        isOpen={selectedImage !== null}
        onClose={() => setSelectedIndex(null)}
        image={selectedImage}
        onPrev={() =>
          setSelectedIndex((prev) =>
            prev === null ? 0 : (prev - 1 + images.length) % images.length
          )
        }
        onNext={() =>
          setSelectedIndex((prev) =>
            prev === null ? 0 : (prev + 1) % images.length
          )
        }
      />
    </section>
  );
}
