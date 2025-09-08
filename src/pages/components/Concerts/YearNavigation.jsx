// components/Concerts/YearNavigation.jsx
"use client";

import ScrollNavigation from "./ScrollNavigation";

export default function YearNavigation({
  years = [],
  scrollToSection,
  currentSection,
  sectionRefs
}) {
  if (!years?.length) return null;

  return (
    <div className="fixed top-1/2 -translate-y-1/2 flex flex-col gap-3 z-50 px-4 max-w-6xl">
      {years.map((year, index) => {
        const isActive = currentSection === index + 1; // offset for hero at index 0
        return (
          <button
            key={year}
            className={`group flex items-center gap-2 text-white text-[12px] transition-all duration-300 cursor-pointer ${
              isActive ? "opacity-100" : "opacity-50 hover:opacity-100"
            }`}
            onClick={() => scrollToSection(index + 1)}
            aria-current={isActive ? "true" : undefined}
          >
            <div
              className={`h-[2px] bg-white transition-all duration-300 ${
                isActive ? "w-8" : "w-4 group-hover:w-8"
              }`}
            ></div>
            <span className={`${isActive ? "font-bold" : "font-normal"}`}>{year}</span>
          </button>
        );
      })}

      {/* Scroll Navigation بر اساس سال‌ها */}
      <ScrollNavigation
        years={years}
        currentSection={currentSection}
        scrollToSection={scrollToSection}
        sectionRefs={sectionRefs}
      />
    </div>
  );
}
