// components/TransitionCurtain.jsx
"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { AnimatePresence, motion } from "framer-motion";

export default function TransitionCurtain() {
  const router = useRouter();
  const [phase, setPhase] = useState("idle"); // idle | cover | reveal

  useEffect(() => {
    const onStart = () => setPhase("cover");      // شروع ناوبری → پرده بیاد بالا و صفحه رو بپوشونه
    const onDone = () => setPhase("reveal");      // صفحهٔ جدید لود شد → پرده بره بالا و محو بشه
    const onErr  = () => setPhase("reveal");

    router.events.on("routeChangeStart", onStart);
    router.events.on("routeChangeComplete", onDone);
    router.events.on("routeChangeError", onErr);
    return () => {
      router.events.off("routeChangeStart", onStart);
      router.events.off("routeChangeComplete", onDone);
      router.events.off("routeChangeError", onErr);
    };
  }, [router.events]);

  return (
    <AnimatePresence mode="wait">
      {phase !== "idle" && (
        <motion.div
          key={phase}
          aria-hidden
          className="fixed inset-0 z-[9999] bg-black pointer-events-none"
          initial={{ y: phase === "cover" ? "100%" : 0 }}
          animate={{ y: phase === "cover" ? 0 : "-100%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          onAnimationComplete={() => {
            if (phase === "reveal") setPhase("idle");
          }}
        />
      )}
    </AnimatePresence>
  );
}
