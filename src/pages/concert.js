// pages/ConcertsPage.jsx
"use client";

import { useRef, useState, useMemo, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Hero from "./components/Hero";
import { useRouter } from "next/router";
import ConcertContent from "./components/Concerts/ConcertContent";
import YearNavigation from "./components/Concerts/YearNavigation";
import ScrollNavigation from "./components/Concerts/ScrollNavigation";

import { concertsData } from "../config/concertConfig";

export default function ConcertsPage() {
  const router = useRouter();
  const isRTL = router?.locale === 'fa' || router?.locale === 'ar';
  const heroTitle = isRTL ? "کنسرت‌ها" : "Concerts";
  const containerRef = useRef(null);
  const sectionRefs = useRef([]);
  const [currentSection, setCurrentSection] = useState(0);
  const [heroOpacity, setHeroOpacity] = useState(1);

  const years = useMemo(() => concertsData.map((c) => c.year), []);

  const scrollToSection = (index) => {
    const el = containerRef.current;
    const target = sectionRefs.current?.[index];
    if (!el || !target) return;

    // Prefer offsetTop for reliable alignment within the scroll container
    const desiredTop = target.offsetTop;
    const maxTop = Math.max(0, el.scrollHeight - el.clientHeight);
    const nextTop = Math.min(desiredTop, maxTop);

    el.scrollTo({ top: nextTop, behavior: "smooth" });
    setCurrentSection(index);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let isTicking = false;
    const handleScroll = () => {
      if (isTicking) return;
      isTicking = true;
      requestAnimationFrame(() => {
        const scrollY = el.scrollTop;

        // Hero fade effect (minimize setState churn)
        const heroSection = sectionRefs.current[0];
        if (heroSection) {
          const heroHeight = heroSection.offsetHeight || 1;
          const nextOpacity = Math.max(0, 1 - (scrollY / heroHeight) * 2);
          if (Math.abs(nextOpacity - heroOpacity) > 0.02) {
            setHeroOpacity(nextOpacity);
          }
        }

        // Detect current section using container-relative centers without forcing layout on each item
        const containerCenterY = scrollY + el.clientHeight / 2;
        let bestIdx = 0;
        let bestDist = Infinity;
        const refs = sectionRefs.current;
        for (let i = 0; i < refs.length; i++) {
          const sec = refs[i];
          if (!sec) continue;
          const centerY = sec.offsetTop + (sec.offsetHeight || 0) / 2;
          const dist = Math.abs(centerY - containerCenterY);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = i;
          }
        }
        if (bestIdx !== currentSection) {
          setCurrentSection(bestIdx);
        }
        isTicking = false;
      });
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence mode="wait">
      <main
        ref={containerRef}
        className="page-scroll relative h-dvh overflow-y-auto scrollbar-hide transition-all duration-500 ease-out bg-black"
        style={{ backgroundColor: '#000000' }}
      >
        {/* Hero Section */}
        <motion.div
          className="fixed inset-0 w-full h-full z-0"
          initial={{ opacity: 1 }}
          animate={{ opacity: heroOpacity }}
          transition={{ duration: 0.3 }}
        >
          <Hero
            title={heroTitle}
            imageSrc="/concert.png"
            imageAlt="Concerts homayoun"
            showScroll={true}
            className={isRTL ? "font-wray-medium" : "font-cormorant-regular"}
          />
        </motion.div>

        <div className="relative z-50 bg-transparent min-h-full">
          {/* Hero spacer */}
          <section
            className="h-screen"
            ref={(el) => (sectionRefs.current[0] = el)}
          />

          {/* Concert sections */}
          <ConcertContent sectionRefs={sectionRefs} data={concertsData} />

          {/* Bottom spacer to allow the last year to align and scroll nicely */}
          <div aria-hidden className="h-12 sm:h-16" />
        </div>

        {/* Navigation */}
        <YearNavigation
          years={years}
          scrollToSection={scrollToSection}
          currentSection={currentSection}
          sectionRefs={sectionRefs}
        />

        {/* <ScrollNavigation
          currentSection={currentSection}
          sectionRefs={sectionRefs}
          scrollToSection={scrollToSection}
        /> */}
      </main>
    </AnimatePresence>
  );
}
