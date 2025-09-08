// MenuImage.jsx
"use client";

import Image from "next/image";
import MenuCloseButton from "./MenuCloseButton";

export default function MenuImage({
  src = "/menu-photo.png",
  alt = "menu background",
  onClose,
}) {
  return (
    <div className="relative order-1 md:order-2">
      <Image
        src={src}
        alt={alt}
        fill
        loading="lazy"
        decoding="async"
        sizes="(min-width: 768px) 50vw, 100vw"
        className="object-cover object-center"
      />

      {/* دکمه بستن */}
      <MenuCloseButton onClick={onClose} />
    </div>
  );
}
