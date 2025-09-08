// components/Hero.jsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/router";

export default function Hero({
  title = "Biography",
  imageSrc = "/life-image.jpg",
  imageAlt = "همایون در صحنه",
  showScroll = true,
  scrollHref = "#intro",
  scrollText = "Scroll to explore",
  className = "",
}) {
  const router = useRouter();
  const isRTL = router.locale === 'fa' || router.locale === 'ar';
  
  // Scroll label text is no longer displayed; keep for aria-label only

  return (
    <section className="relative w-screen h-[170svh] md:h-[190svh] overflow-hidden">
      <motion.div
        className="hero-shell sticky top-0 w-screen h-dvh overflow-hidden z-0
                   transition-transform duration-700 [transition-timing-function:cubic-bezier(.22,.61,.36,1)]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        {/* بک‌گراند تصویر + گرادینت */}
        <div className="absolute inset-0">
          <motion.div
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
            className="w-full h-full"
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center md:object-[40%_center] "
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="absolute inset-0 bg-gradient-to-b from-black/0 via-black/0 to-black/45"
          />
        </div>

        {/* NavBar حذف شد؛ در _app.js ثابت رندر می‌شود */}

        {/* تیتر پایین با تأخیر بعد از NavBar */}
        <motion.div
          className="absolute inset-x-0 bottom-16 z-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.3, ease: "easeOut" }}
        >
          <div className="mx-auto max-w-6xl px-6">
            <h1 className={`hidden md:block text-left text-[48px] tracking-[1px] text-white mt-4 ${className}`}>
              {title}
            </h1>
          </div>
        </motion.div>

        {/* اسکرول (اختیاری) */}
        {showScroll && (
          <motion.div
            className="absolute bottom-[40px] inset-x-0 z-20"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.6, ease: "easeOut" }}
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="flex justify-center">
                <a
                  href={scrollHref}
                  className="group inline-flex items-center hover:opacity-100"
                  aria-label={scrollText}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 2.9 }}
                    whileHover={{ y: 3 }}
                  >
                  <Image
                    src={isRTL ? "/scrol-farsi.svg" : "/images/icons/scroll-eng.svg"}
                    alt="scroll"
                    width={88}
                    height={88}
                    className="opacity-80 transition-transform duration-300 group-hover:translate-y-0.5 mb-5"
                  />
                  </motion.div>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}
