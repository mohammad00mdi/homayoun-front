// components/Concerts/ConcertContent.jsx
"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/router";
import { concertsData, concertsDataFa } from "../../../config/concertConfig";
import { useState } from "react";
import HoverButton from "./HoverButton";
import ImageSliderModal from "./ImageSliderModal";

export default function ConcertContent({ sectionRefs }) {
  const { locale } = useRouter();
  const isRTL = locale === "fa";

  const data = isRTL ? concertsDataFa : concertsData;
  const alignCls = (pos) => (pos === "start" ? "start" : "end");

  // Stateهای بالای کامپوننت
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [isSliderOpen, setIsSliderOpen] = useState(false);
  const [sliderImages, setSliderImages] = useState([]);

  const handleMouseEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {data.map((concert, idx) => {
          const refIndex = idx + 1;

          return (
            <motion.section
              key={`${concert.year}-${idx}`}
              ref={(el) => (sectionRefs.current[refIndex] = el)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="relative overflow-hidden z-50 bg-transparent flex justify-center"
            >
              {/* arze safhe */}
              <div     
                className={`relative w-full max-w-4xl flex items-center justify-${alignCls(
                  concert.alignment
                )}`}
              >
                <div
                  className={`flex flex-col items-${alignCls(
                    concert.alignment
                  )} justify-center gap-2 w-full mt-6 border-b-[0.5px] border-white/50 bg-black bg-opacity-50 p-4`}
                >
                  {/* تصویر */}
                  <div className="overflow-hidden bg-opacity-40 backdrop-blur-sm relative z-50">
                    <Image
                      src={concert.image}
                      alt={`concert ${concert.year}`}
                      width={840}
                      height={720}
                      className="object-cover w-[165px] sm:w-[265px] md:w-[285px] lg:w-[325px] xl:w-[345px] h-auto relative z-50 "
                      priority
                      sizes="(min-width:1280px) 345px, (min-width:1024px) 325px, (min-width:768px) 285px, (min-width:640px) 265px, 165px"
                    />
                  </div>

                  {/* عنوان */}
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-start rounded-lg max-w-[350px]"
                  >
                    <h2
                      className={`font-bold text-2xl text-white font-din-bold text-[24px] ${
                        isRTL
                          ? "text-right font-wray-medium text-justify"
                          : "text-left font-cormorant-semibold text-justify"
                      }`}
                    >
                      {concert.year}
                    </h2>
                  </motion.div>

                  {/* توضیحات */}
                  {concert.description && (
                    <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.5 }}
                      className="text-start rounded-lg"
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: 0.2,
                      }}
                    >
                      <div className="w-full max-w-[350px] rounded-lg mb-4">
                        <p
                          className={`text-gray-200 text-sm leading-relaxed font-cormorant-regular text-[14px] ${
                            isRTL
                              ? "text-right font-wray-medium text-justify"
                              : "text-left font-cormorant-medium text-justify"
                          }`}
                        >
                          {concert.description}
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {/* دکمه‌ها */}
                  {/* دکمه‌ها */}
                  <div className="flex gap-4 relative z-[60]">
                    <HoverButton
                      className={`relative z-[60] cursor-pointer ${
                        isRTL
                          ? "font-wray-medium text-[14px]"
                          : "font-cormorant-medium text-[14px]"
                      }`}
                      onClick={() => {
                        setSliderImages(concert.galleryImages || []);
                        setIsSliderOpen(true);
                      }}
                    >
                      {isRTL ? "تصاویر" : "Gallery"}
                    </HoverButton>

                    {/* فقط برای سکشن اول (idx === 0) */}
                    {idx === 0 && (
                      <HoverButton
                        className={`relative z-[60] cursor-pointer ${
                          isRTL
                            ? "font-wray-medium text-[14px]"
                            : "font-cormorant-medium text-[14px]"
                        }`}
                        onClick={() => {
                          setSliderImages(concert.teamImages || []);
                          setIsSliderOpen(true);
                        }}
                      >
                        {isRTL ? "همکاران کنسرت" : "Concert Team"}
                      </HoverButton>
                    )}
                  </div>
                </div>
              </div>
            </motion.section>
          );
        })}

        {/* Modal اسلایدر تصاویر */}
        <ImageSliderModal
          images={sliderImages}
          isOpen={isSliderOpen}
          onClose={() => setIsSliderOpen(false)}
        />
      </AnimatePresence>
    </>
  );
}
