// components/Menu/Menu.jsx
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import MenuButton from "./MenuButton";
import MenuOverlay from "./MenuOverlay";
import { MENU_ITEMS } from "../../../config/menuItems";

export default function Menu() {
  // One source of truth for timing so scroll + overlay match
  const MENU_ANIM_DURATION = 1.6; // seconds — balanced speed
  // Starts a bit faster, ends gentler (Material-like)
  const EASE_POINTS = [0.4, 0, 0.2, 1];
  const cubicBezier = (p1x, p1y, p2x, p2y) => {
    const cx = 3 * p1x;
    const bx = 3 * (p2x - p1x) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * p1y;
    const by = 3 * (p2y - p1y) - cy;
    const ay = 1 - cy - by;
    const sampleX = (t) => ((ax * t + bx) * t + cx) * t;
    const sampleY = (t) => ((ay * t + by) * t + cy) * t;
    const sampleDX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    const solveT = (x) => {
      let t = x;
      for (let i = 0; i < 8; i++) {
        const x2 = sampleX(t) - x;
        if (Math.abs(x2) < 1e-5) return t;
        const d = sampleDX(t);
        if (Math.abs(d) < 1e-6) break;
        t = t - x2 / d;
      }
      let t0 = 0,
        t1 = 1;
      t = x;
      while (t0 < t1) {
        const x2 = sampleX(t);
        if (Math.abs(x2 - x) < 1e-5) return t;
        if (x > x2) t0 = t;
        else t1 = t;
        t = (t0 + t1) / 2;
      }
      return t;
    };
    return (x) => (p1x === p1y && p2x === p2y ? x : sampleY(solveT(x)));
  };
  const MENU_EASE = cubicBezier(...EASE_POINTS);

  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const firstLinkRef = useRef(null);
  const router = useRouter();

  // RTL support
  const isRTL = router.locale === "fa" || router.locale === "ar";

  useEffect(() => setMounted(true), []);

  // قفل اسکرول + ESC + کلاس ریشه
  useEffect(() => {
    if (!mounted) return;

    const root = document.documentElement;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    let rafId;

    if (open) {
      root.classList.add("menu-open");
      // Set CSS variables so CSS transitions match JS timing
      root.style.setProperty("--menu-duration", `${MENU_ANIM_DURATION}s`);
      root.style.setProperty(
        "--menu-ease",
        `cubic-bezier(${EASE_POINTS[0]}, ${EASE_POINTS[1]}, ${EASE_POINTS[2]}, ${EASE_POINTS[3]})`
      );
      document.body.style.overflow = "hidden";
      // اسکرول نرم به ابتدای کانتینر با همان easing/duration منو
      const scroller = document.querySelector(".page-scroll") || window;
      const getTop = () =>
        scroller === window ? window.scrollY : scroller.scrollTop;
      const setTop = (y) =>
        scroller === window ? window.scrollTo(0, y) : (scroller.scrollTop = y);
      // Disable native smooth snapping during custom animation to avoid jumpiness
      let prevBehavior, prevSnap;
      if (scroller !== window) {
        prevBehavior = scroller.style.scrollBehavior;
        prevSnap = scroller.style.scrollSnapType;
        scroller.style.scrollBehavior = "auto";
        scroller.style.scrollSnapType = "none";
      }
      const start = getTop();
      const change = 0 - start;
      const durationMs = MENU_ANIM_DURATION * 1000;
      let startTime;
      const step = (ts) => {
        if (startTime == null) startTime = ts;
        const elapsed = ts - startTime;
        const t = Math.min(1, elapsed / durationMs);
        const eased = MENU_EASE(t);
        setTop(start + change * eased);
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else if (scroller !== window) {
          // restore behaviors
          scroller.style.scrollBehavior = prevBehavior || "";
          scroller.style.scrollSnapType = prevSnap || "";
        }
      };
      try {
        rafId = requestAnimationFrame(step);
      } catch {
        setTop(0);
        if (scroller !== window) {
          scroller.style.scrollBehavior = prevBehavior || "";
          scroller.style.scrollSnapType = prevSnap || "";
        }
      }
      // فوکوس روی اولین لینک منو
      setTimeout(() => firstLinkRef.current?.focus(), 0);
    } else {
      root.classList.remove("menu-open");
      document.body.style.overflow = "";
    }

    return () => {
      window.removeEventListener("keydown", onKey);
      root.classList.remove("menu-open");
      document.body.style.overflow = "";
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [open, mounted]);

  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);

  const pathname = router.asPath || "";

  return (
    <>
    {/* for change menu botton fully should change bottom  */}
      <div className="menu-shift absolute inset-x-0 left-[0] bottom-[20%] -translate-y-1/2 inset-x-0 z-50">
        <div className="mx-auto max-w-6xl px-6 md:px-6 px-4">
          <div className="flex flex-row-reverse items-center gap-6">
            <MenuButton onClick={toggle} open={open} />
            <p
              onClick={toggle}
              className={`text-white cursor-pointer select-none   
                ${isRTL 
                  ? "font-wray-bold text-[14px] -translate-y-[0px]" 
                  : "font-din-bold text-[14px] translate-y-[3px]"}`}
            >
              {isRTL ? "منو" : "MENU"}
            </p>

          </div>
        </div>
      </div>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open && (
                <MenuOverlay
                  items={MENU_ITEMS}
                  close={close}
                  firstLinkRef={firstLinkRef}
                  pathname={pathname}
                  duration={MENU_ANIM_DURATION}
                  ease={EASE_POINTS}
                  isRTL={isRTL}
                />
              )}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  );
}
