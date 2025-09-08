"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import Logo from "./Logo";
import { MENU_ITEMS } from "../../config/menuItems";
import useIsMobile from "../hooks/useIsMobile";

export default function NavBar() {
  const router = useRouter();
  const pages = MENU_ITEMS;
  const isMobile = useIsMobile();

  const [isNavigating, setIsNavigating] = useState(false);

  const clean = (p = "") => p.replace(/\/$/, "");
  const currentIndex = pages.findIndex(
    (p) => clean(p.href) === clean(router.pathname)
  );

  const currentPage =
    currentIndex >= 0
      ? pages[currentIndex]
      : { label: "", href: router.pathname };

  // Next page without wrapping; hide control on last page
  const nextPage =
    currentIndex >= 0 && currentIndex < pages.length - 1
      ? pages[currentIndex + 1]
      : null;

  // RTL support
  const isRTL = router.locale === "fa" || router.locale === "ar";

  useEffect(() => {
    const handleComplete = () => setIsNavigating(false);
    const handleStart = () => setIsNavigating(true);

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleComplete);
    router.events.on("routeChangeError", handleComplete);

    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleComplete);
      router.events.off("routeChangeError", handleComplete);
    };
  }, [router.events]);

  const handleNextClick = (e) => {
    e.preventDefault();
    if (!isNavigating && nextPage?.href) {
      setIsNavigating(true);
      router.push(nextPage.href);
    }
  };

  return (
    <div className="menu-shift absolute inset-x-0 top-0 z-20 flex justify-center w-full">
      <div className="flex w-full max-w-6xl py-6 px-4 items-center">
        <nav className="flex w-full items-center justify-between">
          {/* Navigation items - سمت چپ */}
          <div className="flex items-center gap-3">
            {/* Container as group so text hover animation still works */}
            <div className="group flex items-center gap-3">
              {/* Arrow icon button: fades out when no next page */}
              <a
                href={nextPage?.href || router.pathname}
                onClick={handleNextClick}
                aria-label={`Go to ${nextPage?.label || "next"}`}
                className={`relative w-8 h-6 transition-opacity duration-500 mt-2 ${
                  nextPage ? "opacity-100" : "opacity-0 pointer-events-none"
                } ${isNavigating ? "pointer-events-none opacity-50" : ""}`}
              >
                {/* next icon */}
                <Image
                  src="/next-1.svg"
                  alt=""
                  width={32}
                  height={24}
                />
                {isNavigating && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-4 h-4 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                  </div>
                )}
              </a>

              {/* Navigation text - فقط در دسکتاپ و قابل کلیک */}
              {!isMobile && (
                <div className="relative w-[120px] h-[22px] block overflow-hidden">
                  {nextPage ? (
                    <a
                      href={nextPage.href}
                      onClick={handleNextClick}
                      className={`cursor-pointer ${
                        isNavigating ? "pointer-events-none opacity-50" : ""
                      }`}
                    >
                      <span className="absolute inset-0 flex items-center justify-start gap-2 opacity-70 transition-all duration-300 group-hover:-translate-y-full">
                        <span
                          className={`font-bold leading-[22px] 
                                      ${
                                        isRTL
                                          ? "font-wray-bold text-[17px] tracking-normal"
                                          : "font-din text-[16px] tracking-[3px] uppercase"
                                      }`}
                        >
                          {isRTL
                            ? currentPage.label?.trim()
                            : currentPage.labelEn?.trim() ||
                              currentPage.label?.trim() ||
                              ""}
                        </span>
                        {currentPage.no ? (
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px]  leading-[11px] tabular-nums bg-white text-black">
                            {currentPage.no}
                          </span>
                        ) : null}
                      </span>

                      <span className="absolute inset-0 flex items-center justify-start gap-2 opacity-0 translate-y-full transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                        <span
                          className={`font-bold leading-[22px] 
                                ${
                                  isRTL
                                    ? "font-wray-bold text-[17px] tracking-normal"
                                    : "font-din text-[16px] tracking-[3px] uppercase"
                                }`}
                        >
                          {isRTL
                            ? nextPage.label?.trim()
                            : nextPage.labelEn?.trim() ||
                              nextPage.label?.trim() ||
                              ""}
                        </span>
                        {nextPage.no ? (
                          <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] leading-[11px] tabular-nums bg-white text-black">
                            {nextPage.no}
                          </span>
                        ) : null}
                      </span>
                    </a>
                  ) : (
                    <div className="flex items-center justify-start gap-2 opacity-70">
                      <span className="font-din font-bold text-[14px] leading-[22px] tracking-[3px] uppercase ">
                        {isRTL
                          ? currentPage.label?.trim()
                          : currentPage.labelEn?.trim() ||
                            currentPage.label?.trim() ||
                            ""}
                      </span>
                      {currentPage.no ? (
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[11px] leading-[11px] tabular-nums bg-white text-black">
                          {currentPage.no}
                        </span>
                      ) : null}
                    </div>
                  )}
                </div>
              )}

              {/* Search icon - در موبایل بدون فاصله */}
              <Link
                href="#"
                className={`hover:opacity-80 ${isMobile ? "" : "-ml-6"}`}
                aria-label="search"
              >
                <Image 
                  src="/search.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </Link>
            </div>
          </div>

          {/* Logo - همیشه سمت راست */}
          <div className="shrink-0">
            <Logo />
          </div>
        </nav>
      </div>
    </div>
  );
}
