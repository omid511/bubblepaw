"use client";

import { Suspense } from "react";
import { MotionConfig } from "framer-motion";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import About from "@/components/About";
import Services from "@/components/Services";
import Pricing from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { StickyCTA } from "@/components/StickyCTA";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main id="main-content" className="scroll-mt-20">
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Pricing />
        <Testimonials />
        <Gallery />
        <Suspense>
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <StickyCTA />
    </MotionConfig>
  );
}
