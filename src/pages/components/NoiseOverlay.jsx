// components/NoiseTiled.jsx
"use client";

export default function NoiseTiled() {
  return (
    <div className="fixed inset-0.5 grid grid-cols-6 grid-rows-10 w-full h-full z-[10] pointer-events-none opacity-2 mix-blend-normal">
      {Array.from({ length: 60 }).map((_, i) => (
        <video
          key={i}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/noise.mp4" type="video/mp4" />
        </video>
      ))}
    </div>
  );
}
