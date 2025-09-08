// components/Menu/MenuOverlay.jsx
"use client";

import { motion } from "framer-motion";
import MenuList from "./MenuList";
import MenuImage from "./MenuImage";
import useIsMobile from "../../hooks/useIsMobile";

export default function MenuOverlay({
  items,
  close,
  firstLinkRef,
  pathname,
  duration = 0.8,
  ease = [0.22, 1, 0.36, 1],
  isRTL = false,
}) {
  const isMobile = useIsMobile();

  return (
    <motion.div
      id="main-menu-panel"
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[999]"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 1 }}
      style={{ willChange: "opacity" }}
    >
      {/* خود پنل: فول‌اسکرین مشکی */}
      <motion.section
        className="absolute inset-0 bg-black text-white h-dvh overflow-hidden"
        initial={{ y: "-100%" }}
        animate={{ y: 0 }}
        exit={{ y: "-100%" }}
        transition={{ duration, ease }}
        style={{ willChange: "transform" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* کانتنت منو: دو ستونه مثل قبل */}
        <div className="relative mx-auto h-full w-dvw grid grid-cols-1 md:grid-cols-2">
          {/* ستون منو (چپ دسکتاپ) */}
          <div className="relative order-2 md:order-1 bg-black text-white flex items-center justify-center md:justify-end md:pr-20">
            {/* خط جداکننده کنار تصویر - فقط در دسکتاپ */}
            {!isMobile && (
              <div className="pointer-events-none absolute right-0 inset-y-0 w-px bg-white/15" />
            )}
            <MenuList
              items={items}
              close={close}
              firstLinkRef={firstLinkRef}
              pathname={pathname}
              isRTL={isRTL}
            />
            {/* لیبل عمودی CHAPTER (اختیاری) */}
            <span
              className={`pointer-events-none absolute hidden md:block left-9 top-6/8 -translate-y-6/8 origin-right -rotate-90 text-[11px] leading-4 opacity-60 tracking-widest
                        ${isRTL ? "font-wray-bold left-13" : "font-din-bold uppercase"}`}
            >
              {isRTL ? "فصل" : "CHAPTER"}
            </span>
          </div>

          {/* ستون تصویر (راست دسکتاپ) - فقط در دسکتاپ */}
          {!isMobile && <MenuImage onClose={close} />}
        </div>
      </motion.section>
    </motion.div>
  );
}
