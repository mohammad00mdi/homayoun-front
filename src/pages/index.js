"use client";

import { useRouter } from "next/router";
import Hero from "./components/Hero";

export default function IndexPage() {
  const router = useRouter();
  const isRTL = router?.locale === 'fa' || router?.locale === 'ar';
  const heroTitle = isRTL ? "Homayoun Shajarian" : "Homayoun Shajarian";

  return (
    <main
      className="relative h-dvh overflow-hidden bg-black"
      style={{ backgroundColor: "#000000" }}
    >
      {/* صفحهٔ خانه کاملاً فیکس و بدون اسکرول */}
      <section className="w-full h-full">
        <Hero
          title={heroTitle}
          imageSrc="/main-photo.png"
          imageAlt="همایون"
          showScroll={false}
          className={isRTL ? "font-cormorant-regular" : "font-cormorant-regular"}
        />
      </section>
      {/* منو و اورلی در _app.jsx رندر می‌شوند */}
    </main>
  );
}
