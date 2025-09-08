// components/Concerts/ImageSliderModal.jsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";
import { createPortal } from "react-dom";

export default function ImageSliderModal({ images = [], isOpen, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mounted, setMounted] = useState(false);

  // Mount flag برای Portal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset index when modal opens
  useEffect(() => {
    if (isOpen) setCurrentIndex(0);
  }, [isOpen, images]);

  // Lock body scroll when open
  useEffect(() => {
    if (!mounted) return;
    const body = document.body;
    if (isOpen) body.classList.add("body-locked");
    else body.classList.remove("body-locked");
    return () => body.classList.remove("body-locked");
  }, [isOpen, mounted]);

  // Keyboard controls
  const handleNext = () =>
    setCurrentIndex((prev) => (prev + 1) % images.length);
  const handlePrev = () =>
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, images.length, onClose]);

  const overlay = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-modal flex items-center justify-center bg-black/60 modal-backdrop"
          onClick={onClose} // Close on backdrop click
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Container محتوا - کلیک روی محتوا بسته نشه */}
          <motion.div
            className="relative w-full max-w-6xl px-4"
            initial={{ scale: 0.98, opacity: 0.98 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.98, opacity: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-3 right-3 md:top-4 md:right-4 rounded-full bg-black/60 text-white px-3 py-1.5 md:px-3.5 md:py-2 hover:bg-black/70 transition z-[1]"
            >
              ✕
            </button>

            {/* Image area */}
            {images.length > 0 && (
              <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-black">
                <Image
                  src={images[currentIndex]}
                  alt={`slider image ${currentIndex + 1}`}
                  fill
                  className="object-contain select-none"
                  priority
                />
              </div>
            )}

            {/* Controls */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrev}
                  aria-label="Previous"
                  className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 px-3 md:px-4 py-2 bg-black/55 text-white rounded-lg hover:bg-black/70 transition"
                >
                  ◀
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next"
                  className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 px-3 md:px-4 py-2 bg-black/55 text-white rounded-lg hover:bg-black/70 transition"
                >
                  ▶
                </button>

                {/* Index / Dots (اختیاری) */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white/90 text-sm bg-black/40 px-3 py-1 rounded-full">
                  {currentIndex + 1} / {images.length}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Render via Portal to <body> تا از کانتکست/ترنسفورم‌ها آزاد باشیم
  if (!mounted) return null;
  return createPortal(overlay, document.body);
}
