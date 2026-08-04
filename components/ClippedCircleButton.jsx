"use client";

import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { useRef } from "react";

export default function ClippedCircleButton({ children, href, className = "" }) {
  const ref = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const radius = useSpring(0, { stiffness: 300, damping: 30 });

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };

  const clipPath = useMotionTemplate`circle(${radius}px at ${smoothX}px ${smoothY}px)`;

  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseEnter={() => radius.set(65)}
      onMouseLeave={() => radius.set(0)}
      className={`relative overflow-hidden inline-flex items-center justify-center ${className}`}
    >
      {/* Base Layer */}
      <div className="relative z-10 w-full h-full flex items-center justify-center pointer-events-none">
        {children}
      </div>

      {/* Clipped Inverted Layer */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none bg-white text-black font-bold"
        style={{ clipPath }}
      >
        {children}
      </motion.div>
    </a>
  );
}
