"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

export interface GalleryImageItem {
  src: string;
  name: string;
  breed: string;
}

interface GalleryLightboxProps {
  isOpen: boolean;
  onClose: () => void;
  image: GalleryImageItem | null;
  onPrev?: () => void;
  onNext?: () => void;
}

export function GalleryLightbox({
  isOpen,
  onClose,
  image,
  onPrev,
  onNext,
}: GalleryLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const opener = document.activeElement;
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${image.name} before and after grooming photo`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-[#111C2D]/80 backdrop-blur-md" />

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo lightbox"
            className="absolute top-4 right-4 z-20 flex size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
          >
            <X className="size-5" aria-hidden="true" />
          </button>

          {onPrev && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Previous photo"
              className="hidden sm:flex absolute left-4 md:left-8 z-20 size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronLeft className="size-5" aria-hidden="true" />
            </button>
          )}

          {onNext && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Next photo"
              className="hidden sm:flex absolute right-4 md:right-8 z-20 size-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <ChevronRight className="size-5" aria-hidden="true" />
            </button>
          )}

          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[78vh] rounded-2xl overflow-hidden bg-[#FFFDF9] border border-white/15 shadow-2xl">
              <Image
                src={image.src}
                alt={`${image.name} — ${image.breed} before and after grooming`}
                width={1200}
                height={900}
                className="w-full h-auto max-h-[78vh] object-contain"
              />
            </div>
            <div className="mt-4 flex items-center justify-between px-1 text-[#FBF6EE]">
              <div>
                <h3 className="font-[var(--font-display)] text-2xl font-medium">
                  {image.name}
                </h3>
                <p className="text-sm text-[#FBF6EE]/75">{image.breed}</p>
              </div>
              <span className="text-xs uppercase tracking-wider text-[#FBF6EE]/60">
                Before &amp; After
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
