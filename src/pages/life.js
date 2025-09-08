// pages/life.js
"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "@studio-freight/lenis";

import Hero from "./components/Hero";
import ScrollFadeBackground from "./components/ScrollFadeBackground";
import Menu from "./components/Menu/Menu";
import BioSections from "./components/BioSections";

export default function LifePage() {
  const router = useRouter();
  const isRTL = router?.locale === "fa" || router?.locale === "ar";
  const heroTitle = isRTL ? "زندگی‌نامه" : "Biography";

  // Refs
  const wrapperRef = useRef(null);    // Lenis wrapper: <main>
  const contentRef = useRef(null);    // Lenis content: inner <div>
  const sectionRefs = useRef([]);     // sections (index 0 = Hero)
  const lenisRef = useRef(null);
  const isAnimatingRef = useRef(false);

  // State
  const [currentSection, setCurrentSection] = useState(0);
  const [heroOpacity, setHeroOpacity] = useState(1);

  // Helper: collect section tops
  const getSectionTops = () =>
    sectionRefs.current.filter(Boolean).map((el) => Math.max(0, el.offsetTop));

  // Init Lenis + handleScroll (opacity + currentSection)
  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      duration: 1.5,        // smoothness
      smoothWheel: true,
      wheelMultiplier: 1.5, // lower = slower feel
      normalizeWheel: true,
    });
    lenisRef.current = lenis;

    // ⬇️ همون لاجیک handleScroll قدیمی؛ فقط منبع scroll از Lenis میاد
    const handleScroll = ({ scroll }) => {
      const scrollY = scroll;

      // Hero opacity
      const hero = sectionRefs.current[0];
      if (hero) {
        const heroH = hero.offsetHeight || wrapper.clientHeight;
        const newOpacity = Math.max(0, 1 - (scrollY / heroH) * 2);
        setHeroOpacity(newOpacity);
      }

      // Find current section
      const tops = getSectionTops();
      if (tops.length) {
        let bestIdx = 0;
        let bestDist = Infinity;
        for (let i = 0; i < tops.length; i++) {
          const d = Math.abs(tops[i] - scrollY);
          if (d < bestDist) {
            bestDist = d;
            bestIdx = i;
          }
        }
        setCurrentSection(bestIdx);
      }
    };

    lenis.on("scroll", handleScroll);

    // RAF loop
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    // Sync once
    lenis.emit();

    return () => {
      lenis.off("scroll", handleScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Wheel paging: section-by-section (no stopping mid-way)
  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const onWheel = (e) => {
      if (isAnimatingRef.current) {
        e.preventDefault();
        return;
      }
      const lenis = lenisRef.current;
      if (!lenis) return;

      const deltaY = e.deltaY;
      if (Math.abs(deltaY) < 2) return; // ignore tiny touchpad jitter
      e.preventDefault();

      const tops = getSectionTops();
      if (!tops.length) return;

      const currentY = lenis.scroll;
      // find nearest section index
      let idx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < tops.length; i++) {
        const d = Math.abs(tops[i] - currentY);
        if (d < bestDist) {
          bestDist = d;
          idx = i;
        }
      }

      const goingDown = deltaY > 0;
      let targetIdx = goingDown
        ? Math.min(tops.length - 1, idx + 1)
        : Math.max(0, idx - 1);

      const targetY = tops[targetIdx];
      isAnimatingRef.current = true;
      lenis.scrollTo(targetY, {
        duration: 1.0,
        easing: (t) => 1 - Math.pow(1 - t, 3),
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });
    };

    wrapper.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      wrapper.removeEventListener("wheel", onWheel, { passive: false });
    };
  }, []);

  // Keyboard support: ArrowUp/Down (optional)
  useEffect(() => {
    const onKey = (e) => {
      if (isAnimatingRef.current) return;
      const lenis = lenisRef.current;
      if (!lenis) return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        const tops = getSectionTops();
        if (!tops.length) return;
        const next = Math.min(tops.length - 1, currentSection + 1);
        isAnimatingRef.current = true;
        lenis.scrollTo(tops[next], {
          duration: 1.0,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          onComplete: () => (isAnimatingRef.current = false),
        });
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        const tops = getSectionTops();
        if (!tops.length) return;
        const prev = Math.max(0, currentSection - 1);
        isAnimatingRef.current = true;
        lenis.scrollTo(tops[prev], {
          duration: 1.0,
          easing: (t) => 1 - Math.pow(1 - t, 3),
          onComplete: () => (isAnimatingRef.current = false),
        });
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [currentSection]);

  return (
    <AnimatePresence>
      <main
        ref={wrapperRef}
        className="relative h-dvh overflow-hidden bg-black"
        style={{ backgroundColor: "#000000" }}
      >
        <div ref={contentRef}>
          <ScrollFadeBackground />

          {/* Hero (section 0) */}
          <section
            className="h-screen relative"
            ref={(el) => (sectionRefs.current[0] = el)}
          >
            <motion.div
              className="absolute inset-0 will-change-opacity"
              initial={false}
              animate={{ opacity: heroOpacity }}
              transition={{ duration: 0.08, ease: "linear" }}
            >
              <Hero
                title={heroTitle}
                imageSrc="/life-image.jpg"
                imageAlt="همایون در صحنه"
                showScroll={true}
                className={isRTL ? "font-wray-medium" : "font-cormorant-regular"}
              />
            </motion.div>
          </section>

          {/* سایر بخش‌ها: مطمئن شو هر سکشن داخل BioSections هم ref می‌گیرد */}
          <BioSections sectionRefs={sectionRefs} />
        </div>
      </main>
    </AnimatePresence>
  );
}
