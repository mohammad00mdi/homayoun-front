// components/Concerts/HoverButton.jsx
"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function HoverButton({ children, className = "", onClick }) {
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setHoverPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <motion.button
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={`relative overflow-hidden px-2 py-1  border-white font-semibold text-white  ${className}`}
      style={{ backgroundColor: "rgba(128, 128, 128, 0.4)" }} // 👈 هم‌رنگ ScrollNavigation
    >
      {/* افکت ripple */}
      {isHovered && (
        <motion.span
          className="absolute bg-white z-0 rounded-full pointer-events-none"
          style={{
            top: hoverPos.y,
            left: hoverPos.x,
            width: 0,
            height: 0,
          }}
          animate={{
            width: 300,
            height: 300,
            top: -150,
            left: -150,
          }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      )}
      {/* متن دکمه */}
      <span
        className={`relative z-10 transition-colors duration-300 ${
          isHovered ? "text-black" : "text-white"
        }`}
      >
        {children}
      </span>
    </motion.button>
  );
}
