"use client";

import { Phone, Mail, MapPin, PawPrint } from "lucide-react";
import { content } from "@/config/content";
import { contact } from "@/config/contact";
import { InstagramIcon, FacebookIcon } from "@/components/SocialIcons";

const { hours, serviceArea, tagline, copyright } = content.footer;

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com/bubblepaws",
    icon: InstagramIcon,
  },
  {
    name: "Facebook",
    href: "https://facebook.com/bubblepaws",
    icon: FacebookIcon,
  },
] as const;

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Pricing", href: "#pricing" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;

export default function Footer() {
  const phoneHref = `tel:${contact.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <footer className="bg-[#111C2D] text-[#FBF6EE] px-5 sm:px-8 lg:px-12 pt-16 pb-24 md:pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-14">
          {/* Brand column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <a href="#home" className="inline-flex items-center gap-2.5 w-fit">
              <span className="flex size-9 items-center justify-center rounded-xl bg-[#D95B16] text-white">
                <PawPrint className="size-4.5" aria-hidden="true" />
              </span>
              <span className="font-[var(--font-display)] text-2xl font-medium tracking-tight text-[#FFFDF9]">
                Bubble Paws
              </span>
            </a>
            <p className="text-sm text-[#FBF6EE]/70 max-w-sm leading-relaxed">
              One-on-one mobile dog grooming in South Austin. No cages, no car
              rides, no barking lobby — just a clean, happy pup and a neighbor
              who remembers their name.
            </p>
            <p className="font-[var(--font-accent)] text-xl text-[#F59E6C]">
              {tagline}
            </p>
            <div className="flex items-center gap-3 pt-1">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Bubble Paws on ${s.name}`}
                  className="flex size-10 items-center justify-center rounded-xl bg-white/8 text-[#FBF6EE]/80 transition-colors hover:bg-[#D95B16] hover:text-white"
                >
                  <s.icon className="size-4.5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold text-[#FBF6EE]/65 uppercase tracking-[0.15em]">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#FBF6EE]/75 hover:text-[#F59E6C] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h3 className="text-xs font-bold text-[#FBF6EE]/65 uppercase tracking-[0.15em]">
              Direct Contact
            </h3>
            <div className="space-y-3.5 text-sm text-[#FBF6EE]/80">
              <a
                href={phoneHref}
                className="flex items-center gap-3 hover:text-[#F59E6C] transition-colors"
              >
                <Phone className="size-4 shrink-0 text-[#F59E6C]" aria-hidden="true" />
                {contact.phone}
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-3 hover:text-[#F59E6C] transition-colors"
              >
                <Mail className="size-4 shrink-0 text-[#F59E6C]" aria-hidden="true" />
                {contact.email}
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="size-4 shrink-0 mt-0.5 text-[#F59E6C]" aria-hidden="true" />
                <div>
                  <p>{serviceArea}</p>
                  <p className="text-[#FBF6EE]/60 mt-1">{hours}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar — honest, zero dead # links */}
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBF6EE]/55">
          <p>{copyright}</p>
          <p>Locally owned &amp; operated in South Austin, TX</p>
        </div>
      </div>
    </footer>
  );
}
