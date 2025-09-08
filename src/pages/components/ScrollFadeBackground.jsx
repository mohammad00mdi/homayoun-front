"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

export default function ScrollFadeBackground() {
  const { scrollYProgress } = useScroll();
  const backgroundOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  return (
    <motion.div
      className="fixed inset-0 w-full h-full z-0"
      initial={{ opacity: 1 }}
      style={{ opacity: backgroundOpacity }}
    >
      <Image
        src="/4f4c36680a4d3afbb0c1563bf0fc3d6b28ce2614.jpg"
        alt="singer"
        fill
        style={{ objectFit: "cover" }}
        priority
      />
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 z-10 opacity-50 object-cover w-full h-full mix-blend-normal"
      >
        <source src="/noise.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </motion.div>
  );
}