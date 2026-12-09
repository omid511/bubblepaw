import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Caveat } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: {
    default: "Bubble Paws — Mobile Dog Grooming in South Austin",
    template: "%s | Bubble Paws",
  },
  description:
    "One-on-one mobile dog grooming right in your South Austin driveway. No cages, no car rides, no waiting rooms — just calm, personal care.",
  openGraph: {
    title: "Bubble Paws — Mobile Dog Grooming in South Austin",
    description:
      "One-on-one mobile dog grooming right in your South Austin driveway. Stress-free for dogs, effortless for owners.",
    type: "website",
    locale: "en_US",
    siteName: "Bubble Paws",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bubble Paws — Mobile Dog Grooming in South Austin",
    description:
      "One-on-one mobile dog grooming right in your South Austin driveway. Stress-free for dogs, effortless for owners.",
  },
  other: {
    "theme-color": "#D95B16",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Bubble Paws",
  description:
    "One-on-one mobile dog grooming right in your South Austin driveway. Stress-free for dogs, effortless for owners.",
  areaServed: "South Austin, TX",
  telephone: "+1-512-555-0123",
  openingHours: "Mo-Sa 08:00-18:00",
  priceRange: "$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`min-h-screen antialiased bg-[#FBF6EE] text-[#111C2D] selection:bg-[#D95B16]/20 selection:text-[#111C2D] ${fraunces.variable} ${plusJakarta.variable} ${caveat.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#111C2D] focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-[#FBF6EE] focus:shadow-lg"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
