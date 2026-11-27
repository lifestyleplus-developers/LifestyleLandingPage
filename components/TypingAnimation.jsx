"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTypewriter } from "./useTypewriter";

export function TypingAnimation({
  words = [],
  typingSpeed = 200,
  deletingSpeed = 50,
  pauseDuration = 2000,
  className = ""
}) {
  const text = useTypewriter(words, { typingSpeed, deletingSpeed, pauseDuration });

  return (
    <span className={`inline-flex items-center relative whitespace-nowrap ${className}`}>
      <span className="!inline-block">{text || "\u200B"}</span>
      <motion.span 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ 
          repeat: Infinity, 
          duration: 0.5, 
          repeatType: "reverse", 
          ease: "easeInOut" 
        }}
        className="!inline-block font-normal ml-[2px] opacity-70 -mt-[0.1em]"
      >
        |
      </motion.span>
    </span>
  );
}
