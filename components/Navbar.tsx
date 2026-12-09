"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { MenuIcon, XIcon, Phone, PawPrint } from "lucide-react";
import { cn } from "@/lib/utils";
import { contact } from "@/config/contact";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Navbar() {
  const [active, setActive] = useState<string>("#home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = links.map((l) => l.href.slice(1));
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActive(`#${id}`);
          }
        },
        { rootMargin: "-22% 0px -65% 0px" }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const phoneHref = `tel:${contact.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#FBF6EE]/92 backdrop-blur-md border-b border-[#111C2D]/10 shadow-[0_4px_24px_rgba(17,28,45,0.05)]"
          : "bg-[#FBF6EE]/70 backdrop-blur-sm border-b border-transparent"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 group focus-visible:rounded-lg"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-[#D95B16] text-white transition-transform duration-300 group-hover:-rotate-6">
            <PawPrint className="size-4.5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-[var(--font-display)] text-lg font-medium tracking-tight text-[#111C2D] leading-none">
              Bubble Paws
            </span>
            <span className="text-[11px] font-medium tracking-wide text-[#526072] mt-0.5 hidden sm:block">
              South Austin Mobile Grooming
            </span>
          </div>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-[#111C2D] font-semibold"
                      : "text-[#526072] hover:text-[#111C2D]"
                  )}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#D95B16]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111C2D]/80 hover:text-[#D95B16] transition-colors"
          >
            <Phone className="size-3.5 text-[#D95B16]" aria-hidden="true" />
            {contact.phone}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#111C2D] hover:bg-[#D95B16] text-[#FBF6EE] px-5 py-2.5 text-sm font-semibold transition-colors duration-200 shadow-sm"
          >
            Book Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className="lg:hidden flex items-center justify-center size-10 rounded-full border border-[#111C2D]/15 bg-[#FFFDF9] text-[#111C2D] hover:border-[#D95B16]/40 transition-colors"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? (
            <XIcon className="size-5" aria-hidden="true" />
          ) : (
            <MenuIcon className="size-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <motion.div
        style={{ scaleX }}
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#D95B16] origin-left"
      />

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="lg:hidden bg-[#FFFDF9] border-t border-[#111C2D]/10 overflow-hidden shadow-xl"
          >
            <ul className="flex flex-col gap-1 px-5 py-5">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active === link.href
                        ? "bg-[#FDECE1] text-[#BA4A0E] font-semibold"
                        : "text-[#111C2D]/80 hover:bg-[#F3E9DB]/60 hover:text-[#111C2D]"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-3 pt-3 border-t border-[#111C2D]/10 flex flex-col gap-2.5">
                <a
                  href={phoneHref}
                  className="flex items-center justify-center gap-2 rounded-full border border-[#111C2D]/15 py-3 text-sm font-semibold text-[#111C2D]"
                >
                  <Phone className="size-4 text-[#D95B16]" aria-hidden="true" />
                  Call {contact.phone}
                </a>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-full bg-[#D95B16] hover:bg-[#BA4A0E] py-3 text-center text-sm font-semibold text-white transition-colors"
                >
                  Book Now
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
