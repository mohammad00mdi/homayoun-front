"use client";
import { useRouter } from "next/router";

export default function MenuCloseButton({ onClick, label = "CLOSE MENU" }) {
  const { locale } = useRouter();
  const isRTL = locale === "fa";
  const rtlLabel = isRTL ? "بستن منو" : label;
  const fontClass = isRTL ? "font-wray-bold" : "font-din-bold";

  return (
    <button
      aria-label={rtlLabel}
      title={rtlLabel}
      onClick={onClick}
      className={[
        "group absolute flex items-center gap-3 flex-row-reverse",
        "top-10 left-6",
        "md:left-12 md:top-[75%] md:-translate-y-1/2",
        "p-3 -m-3 rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
        "text-white/80 hover:text-white transition cursor-pointer"
      ].join(" ")}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        className="opacity-80 group-hover:opacity-100 shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <line x1="4" y1="4" x2="18" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="18" y1="4" x2="4" y2="18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span
        className={`hidden md:inline-block text-[14px] leading-5 opacity-70 group-hover:opacity-100 select-none  ${fontClass}`}
      >
        {rtlLabel}
      </span>
    </button>
  );
}
