"use client";

import { useState, useEffect } from "react";
import { preload } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Phone, Sparkles } from "lucide-react";
import offers from "@/data/offers.json";

const slides = [
  {
    // Commercial (Don 12-02): stock photo (Pexels 20425755, free license), so the alt stays general, never "MGP project".
    image: "/images/heroes/commercial-hangar-2560.jpg",
    alt: "High-gloss commercial floor coating in an aircraft hangar",
    dim: 0.35, // bright white hangar: darken so the gold headline stays readable
  },
  {
    image: "/images/heroes/pool-deck-2560.jpg",
    alt: "Premium pool deck coating across San Luis Obispo County",
  },
  {
    // Commercial (Don 12-02): stock photo (Pexels 36230779, free license), alt stays general.
    image: "/images/heroes/commercial-warehouse-2560.jpg",
    alt: "Seamless commercial floor coating in a large warehouse",
    dim: 0.45, // bright back wall washed out the gold "SURFACES." (live check 12-02)
  },
  {
    image: "/images/heroes/patio-2560.jpg",
    alt: "Beautiful patio coating for outdoor living in SLO County",
  },
];

export default function HeroSlider() {
  // The first slide is the homepage's largest paint (a CSS background, which
  // the browser can't discover early). Hint it so it starts downloading with
  // the HTML. Slides use 2560px web copies (2026-12-02; originals were 0.7-1.1 MB).
  preload(slides[0].image, { as: "image", fetchPriority: "high" });
  const [current, setCurrent] = useState(0);
  const o = offers.current;

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] w-full overflow-hidden">
      {/* Image slides with crossfade + cinematic zoom */}
      <AnimatePresence mode="sync">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1.12 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.5 },
            scale: { duration: 8, ease: "linear" },
          }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${slides[current].image})`,
            }}
          />
          {"dim" in slides[current] && (
            <div className="absolute inset-0 bg-black" style={{ opacity: (slides[current] as { dim?: number }).dim }} />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Dark gradient overlay — lighter to show image, heavier at bottom for text */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/25 to-primary/15 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/40 via-transparent to-primary/15 z-10" />

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="max-w-site mx-auto px-6 pb-20 md:pb-24">
          <div className="flex flex-col md:flex-row items-end md:items-center justify-between gap-8">
            {/* Logo bottom-left on desktop */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="shrink-0 hidden md:block"
            >
              <Image
                src="/images/mgp-logo.png"
                alt="MGP Coatings"
                width={280}
                height={140}
                className="w-44 lg:w-52 xl:w-56 h-auto drop-shadow-[0_0_20px_rgba(255,255,255,0.3)] rounded-md"
                priority
              />
            </motion.div>

            {/* Headline + offer + CTAs */}
            <div className="flex-1 text-center md:text-left md:pl-8 max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="inline-flex items-center gap-2 bg-gold/20 border border-gold/50 backdrop-blur-md text-gold px-3 py-1.5 rounded-full text-[10px] md:text-xs font-montserrat uppercase tracking-[0.2em] font-bold mb-4"
              >
                <Sparkles size={12} />
                {o.expiresLabel}
              </motion.div>

              {/* Slogan, not a heading: the page's one h1 is the keyword h1 in page.tsx */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="font-playfair text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream leading-[1.05] uppercase tracking-tight"
              >
                Transforming<br />
                <span className="text-gold">Surfaces.</span>
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8, duration: 0.8 }}
                className="text-cream/85 mt-4 text-base md:text-lg max-w-xl mx-auto md:mx-0"
              >
                <span className="text-gold font-bold">{o.headline}</span> — epoxy and polyurea floor coatings for garages, pool decks, patios and{" "}
                <Link href="/commercial-floor-coatings/" className="text-gold underline underline-offset-4 hover:text-gold/80">
                  commercial floors
                </Link>{" "}
                across San Luis Obispo County.
              </motion.p>

              {/* Trust chips — inline with content, not floating at top */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.8 }}
                className="flex flex-wrap items-center justify-center md:justify-start gap-2 mt-5"
              >
                {o.trustChips.map((chip: string, i: number) => (
                  <span
                    key={i}
                    className="bg-primary/60 backdrop-blur-md border border-gold/30 text-cream px-3 py-1.5 rounded-full text-[10px] md:text-xs font-montserrat tracking-wider"
                  >
                    {chip}
                  </span>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="mt-7 flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start"
              >
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 font-montserrat text-xs uppercase tracking-[0.15em] bg-gold text-primary px-8 py-4 rounded hover:bg-gold/90 transition-all duration-300 font-bold shadow-2xl"
                >
                  {o.ctaText}
                </Link>
                <a
                  href="tel:8059525301"
                  className="inline-flex items-center gap-2 font-montserrat text-xs uppercase tracking-[0.15em] border border-cream/30 text-cream px-8 py-4 rounded hover:border-gold hover:text-gold transition-all duration-300 backdrop-blur-md bg-primary/30"
                >
                  <Phone size={14} />
                  (805) 952-5301
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown size={20} className="text-cream/30" />
        </motion.div>
      </motion.div>
    </section>
  );
}
