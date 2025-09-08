"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { bioSections, bioSectionsfa } from "../../config/bioconfig";
import { useRouter } from "next/router";

export default function BioContent({ sectionRefs }) {
  const { locale } = useRouter();
  const isRTL = locale === "fa";

  const data = isRTL ? bioSectionsfa : bioSections;
  

  return (
    <AnimatePresence mode="wait">
      {data.map((sec, index) => {
        const isEven = index % 3 === 1;
        const isVertical = index % 4 === 3;

        return (
          <motion.section
            key={`${sec.title || "section"}-${index}`}
            className="relative h-screen snap-start overflow-hidden z-10 bg-transparent flex justify-center items-center px-8"
          >
            <div
              dir={isRTL ? "rtl" : "ltr"} // اضافه کردن راست‌چین برای کل سکشن
              className={`w-full max-w-[80%] flex ${
                isVertical ? "flex-col gap-8 md:gap-10" : "flex-row gap-8 md:gap-12 xl:gap-10"
              } items-center justify-center`}

            >
              {isVertical ? (
                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, y: -50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-5xl flex justify-center"
                  >
                    <div className="relative max-w-[1380px] h-[400px] md:h-[500px] lg:h-[45%]">
                      <Image
                        src={sec.image}
                        alt={sec.title || `section ${index + 1}`}
                        width={1000}
                        height={550}
                        className="object-cover rounded-none"
                      />
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut",
                      delay: 0.2,
                    }}
                    className="bg-black text-white max-w-5xl p-6 text-justify"
                  >
                    {sec.title && (
                      <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className={`mb-6 text-[42px] font-bold  ${
                          isRTL ? "text-right font-wray-bold " : "text-left font-cormorant-medium"
                        }`}
                        
                      >
                        {sec.title}
                      </motion.h2>
                    )}
                    {sec.description && (
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className={`text-gray-200 leading-relaxed mb-3 text-[20px] text-justify ${
                          isRTL ? "text-right font-wray-medium  text-justify" : "text-left font-cormorant-medium text-justify"
                        }`}
                        style={{ textAlign: isRTL ? "justify" : "justify" }}
                      >
                        {sec.description}
                      </motion.p>
                    )}
                    {sec.description2 && (
                      <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className={`text-gray-200 leading-relaxed text-[20px] text-justify ${
                          isRTL ? "text-right font-wray-medium text-justify" : "text-left font-cormorant-medium text-justify"
                        }`}
                        style={{ textAlign: isRTL ? "justify" : "justify" }}
                      >
                        {sec.description2}
                      </motion.p>
                    )}
                  </motion.div>
                </div>
              ) : isEven ? (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="flex-shrink-0 overflow-hidden shadow-lg"
                  >
                    <Image
                      src={sec.image}
                      alt={sec.title || `section ${index + 1}`}
                      width={350}
                      height={350}
                      className="object-cover"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{
                      duration: 0.8,
                      ease: "easeOut",
                      delay: 0.2,
                    }}
                    className="text-white backdrop-blur-sm p-6 rounded-lg max-w-[50%]"
                  >
                    {sec.title && (
                      <h2
                        className={`font-bold text-[48px] mb-4 ${
                          isRTL ? "text-right font-wray-medium " : "text-left font-cormorant-medium"
                        }`}
                      >
                        {sec.title}
                      </h2>
                    )}
                    {sec.description && (
                      <p
                        className={`text-gray-200 leading-relaxed mb-3 text-[20px] text-justify ${
                          isRTL ? "text-right font-wray-medium text-justify" : "text-left font-cormorant-medium text-justify"
                        }`}
                        style={{ textAlign: isRTL ? "justify" : "justify" }}
                      >
                        {sec.description}
                      </p>
                    )}
                    {sec.description2 && (
                      <p
                        className={`text-gray-200 text-[20px] text-justify ${
                          isRTL ? "text-right font-wray-medium text-justify" : "text-left font-cormorant-medium text-justify"
                        }`}
                        style={{ textAlign: isRTL ? "justify" : "justify" }}
                      >
                        {sec.description2}
                      </p>
                    )}
                  </motion.div>
                </>
              ) : (
                <>
                  <motion.div
                    className="text-white backdrop-blur-sm p-6 max-w-[50%]"
                  >
                    {sec.title && (
                      <h2
                        className={`font-bold text-[48px] mb-4${
                          isRTL ? "text-right font-wray-medium text-justify" : "text-left font-cormorant-medium text-justify"
                        }`}
                      >
                        {sec.title}
                      </h2>
                    )}
                    {sec.description && (
                      <p
                        className={`text-gray-200 leading-relaxed mb-3 text-[20px] text-justify ${
                          isRTL ? "text-right font-wray-medium text-justify" : "text-left font-cormorant-medium text-justify"
                        }`}
                        style={{ textAlign: isRTL ? "justify" : "justify" }}
                      >
                        {sec.description}
                      </p>
                    )}
                    {sec.description2 && (
                      <p
                        className={`text-gray-200 text-[20px] text-justify ${
                          isRTL ? "text-right font-wray-medium text-justify" : "text-left font-cormorant-medium text-justify"
                        }`}
                        style={{ textAlign: isRTL ? "justify" : "justify" }}
                      >
                        {sec.description2}
                      </p>
                    )}
                  </motion.div>

                  <motion.div className="flex-shrink-0 overflow-hidden shadow-lg">
                    <Image
                      src={sec.image}
                      alt={sec.title || `section ${index + 1}`}
                      width={350}
                      height={350}
                      className="object-cover"
                    />
                  </motion.div>
                </>
              )}
            </div>
          </motion.section>
        );
      })}
    </AnimatePresence>
  );
}
