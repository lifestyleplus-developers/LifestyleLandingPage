"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export function TypingAnimation({ 
  words = [], 
  typingSpeed = 200, 
  deletingSpeed = 50, 
  pauseDuration = 2000,
  className = "" 
}) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!words || words.length === 0) return;

    const currentWord = words[wordIndex];
    let timeout;

    if (!isDeleting) {
      if (text.length < currentWord.length) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length + 1));
        }, typingSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDuration);
      }
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => {
          setText(currentWord.slice(0, text.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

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
