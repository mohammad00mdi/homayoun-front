import { useRef, useState, useEffect } from "react";

export default function useScrollSections() {
  const containerRef = useRef(null);
  const sectionRefs = useRef([]);
  const [currentSection, setCurrentSection] = useState(0);
  const [heroOpacity, setHeroOpacity] = useState(1);

  const scrollToSection = (index) => {
    if (!sectionRefs.current?.length || index < 0 || index >= sectionRefs.current.length) {
      return;
    }

    requestAnimationFrame(() => {
      sectionRefs.current[index]?.scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest",
      });
    });

    setCurrentSection(index);
  };

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleScroll = () => {
      const scrollY = el.scrollTop;

      const heroSection = sectionRefs.current[0];
      if (heroSection) {
        const heroHeight = heroSection.offsetHeight;
        const newOpacity = Math.max(0, 1 - (scrollY / heroHeight) * 2);
        setHeroOpacity(newOpacity);
      }

      let bestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < sectionRefs.current.length; i++) {
        const sec = sectionRefs.current[i];
        if (!sec) continue;
        const dist = Math.abs(sec.offsetTop - scrollY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = i;
        }
      }
      setCurrentSection(bestIdx);
    };

    el.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => el.removeEventListener("scroll", handleScroll);
  }, []);

  return { containerRef, sectionRefs, currentSection, heroOpacity, scrollToSection };
}