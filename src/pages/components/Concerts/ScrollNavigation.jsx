// components/ScrollNavigation.jsx
"use client";

export default function ScrollNavigation({ years = [], currentSection, scrollToSection, sectionRefs }) {
  // Use refs to determine true bounds, including hero at index 0
  const totalSections = Array.isArray(sectionRefs?.current)
    ? sectionRefs.current.filter(Boolean).length
    : 0;
  const lastIndex = Math.max(0, totalSections - 1);

  const scrollClamped = (index) => {
    if (totalSections === 0) return;
    const clamped = Math.min(Math.max(0, index), lastIndex);
    scrollToSection(clamped);
  };

  const canScrollUp = currentSection > 0 && totalSections > 0;
  const canScrollDown = currentSection < lastIndex && totalSections > 0;

  return (
    <div className="flex gap-2 z-50 py-5">
      <button
      className="w-6 h-6 flex items-center justify-center rounded-full text-white disabled:opacity-30 text-[10px]"
        style={{ backgroundColor: "rgba(128, 128, 128, 0.4)" }}
        onClick={() => scrollClamped(currentSection - 1)}
        disabled={!canScrollUp}
        aria-label="Scroll up"
      >
        ▲
      </button>
      <button
      className="w-6 h-6 flex items-center justify-center rounded-full text-white disabled:opacity-30 text-[10px]"
        style={{ backgroundColor: "rgba(128, 128, 128, 0.4)" }}
        onClick={() => scrollClamped(currentSection + 1)}
        disabled={!canScrollDown}
        aria-label="Scroll down"
      >
        ▼
      </button>
    </div>
  );
}
