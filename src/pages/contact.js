// pages/contact.js
"use client";

import { useRef, useState, useEffect } from "react";
import { useRouter } from "next/router";
import { motion, AnimatePresence } from "framer-motion";
import Lenis from "@studio-freight/lenis";

import Hero from "./components/Hero";

// 👇 یک کامپوننت کوچک برای متن‌های LTR (مثل ایمیل و شماره)
const LTR = ({ children, className = "" }) => (
  <span dir="ltr" className={`inline-block ${className}`}>
    {children}
  </span>
);

export default function ContactPage() {
  const router = useRouter();
  const isRTL = router?.locale === "fa" || router?.locale === "ar";
  const heroTitle = isRTL ? "تماس با ما" : "Contact Us";

  const wrapperRef = useRef(null);
  const contentRef = useRef(null);
  const sectionRefs = useRef([]);
  const lenisRef = useRef(null);

  const [heroOpacity, setHeroOpacity] = useState(1);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const content = contentRef.current;
    if (!wrapper || !content) return;

    const lenis = new Lenis({
      wrapper,
      content,
      duration: 1.4,
      smoothWheel: true,
      wheelMultiplier: 1.4,
      normalizeWheel: true,
    });
    lenisRef.current = lenis;

    const handleScroll = ({ scroll }) => {
      const hero = sectionRefs.current[0];
      if (hero) {
        const heroH = hero.offsetHeight || wrapper.clientHeight;
        const newOpacity = Math.max(0, 1 - (scroll / heroH) * 2);
        setHeroOpacity(newOpacity);
      }
    };

    lenis.on("scroll", handleScroll);

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    lenis.emit();

    return () => {
      lenis.off("scroll", handleScroll);
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <AnimatePresence mode="wait">
      <main
        ref={wrapperRef}
        className="relative h-dvh overflow-hidden bg-black"
        dir={isRTL ? "rtl" : "ltr"}
      >
        <div ref={contentRef}>
          {/* Hero Section */}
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
                imageSrc="/contact-us.jpg"
                imageAlt={
                  isRTL
                    ? "تماس با همایون شجریان"
                    : "Contact Homayoun Shajarian"
                }
                showScroll={true}
                className={isRTL ? "font-wray-medium" : "font-cormorant-regular"}
              />
            </motion.div>
          </section>

          {/* Contact Content Section */}
          <section className="min-h-screen bg-black text-white flex items-center justify-center px-6 py-12">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-20%" }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <h2
                  className={`${
                    isRTL ? "font-wray-bold" : "font-cormorant-bold"
                  } text-4xl md:text-4xl mb-8`}
                >
                  {isRTL ? "تماس با ما" : "Get in Touch"}
                </h2>

                <div className="grid md:grid-cols-2 gap-12 text-left">
                  {/* Booking & Management */}
                  <div className="space-y-6">
                    <h3
                      className={`${
                        isRTL ? "font-wray-bold" : "font-cormorant-bold"
                      } text-xl tracking-wider uppercase text-center`}
                    >
                      {isRTL ? "رزرو و مدیریت" : "Booking & Management"}
                    </h3>
                    <p
                      className={`${
                        isRTL ? "font-wray-medium" : "font-cormorant-medium"
                      } text-[20px] leading-relaxed text-center`}
                    >
                      {isRTL
                        ? "برای رزرو کنسرت‌ها، همکاری‌ها و درخواست‌های حرفه‌ای"
                        : "For concert bookings, collaborations, and professional inquiries"}
                    </p>
                    <div className="space-y-2">
                      <p
                        className={`${
                          isRTL
                            ? "font-wray-medium"
                            : "font-cormorant-medium"
                        } text-sm text-center`}
                      >
                        {isRTL ? (
                          <>
                            ایمیل:{" "}
                            <LTR>info@homayounshajarian.com</LTR>
                          </>
                        ) : (
                          "Email: info@homayounshajarian.com"
                        )}
                      </p>
                      <p
                        className={`${
                          isRTL
                            ? "font-wray-medium"
                            : "font-cormorant-medium"
                        } text-sm text-center`}
                      >
                        {isRTL ? (
                          <>
                            تلفن: <LTR>+1 (555) 123-4567</LTR>
                          </>
                        ) : (
                          "Phone: +1 (555) 123-4567"
                        )}
                      </p>
                    </div>
                  </div>

                  {/* Media & Press */}
                  <div className="space-y-6">
                    <h3
                      className={`${
                        isRTL ? "font-wray-bold" : "font-cormorant-bold"
                      } text-xl tracking-wider uppercase text-center`}
                    >
                      {isRTL ? "رسانه و مطبوعات" : "Media & Press"}
                    </h3>
                    <p
                      className={`${
                        isRTL ? "font-wray-medium" : "font-cormorant-medium"
                      } text-[20px] leading-relaxed text-center`}
                    >
                      {isRTL
                        ? "برای مصاحبه‌ها، اطلاعیه‌های مطبوعاتی و مطالب تبلیغاتی"
                        : "For media interviews, press releases, and promotional materials"}
                    </p>
                    <div className="space-y-2">
                      <p
                        className={`${
                          isRTL
                            ? "font-wray-medium"
                            : "font-cormorant-medium"
                        } text-sm text-center`}
                      >
                        {isRTL ? (
                          <>
                            ایمیل: <LTR>press@homayounshajarian.com</LTR>
                          </>
                        ) : (
                          "Email: press@homayounshajarian.com"
                        )}
                      </p>
                      <p
                        className={`${
                          isRTL
                            ? "font-wray-medium"
                            : "font-cormorant-medium"
                        } text-sm text-center`}
                      >
                        {isRTL ? (
                          <>
                            تلفن: <LTR>+1 (555) 987-6543</LTR>
                          </>
                        ) : (
                          "Phone: +1 (555) 987-6543"
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </div>
      </main>
    </AnimatePresence>
  );
}
