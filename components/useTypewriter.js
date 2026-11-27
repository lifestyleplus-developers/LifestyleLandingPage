"use client";

import { useEffect, useState } from "react";

/**
 * Types each word out, pauses, deletes it and moves to the next, forever.
 * Returns the text to show right now. When `active` is false it stops and
 * holds the current text (e.g. once a visitor starts typing).
 */
export function useTypewriter(
  words,
  { typingSpeed = 120, deletingSpeed = 50, pauseDuration = 2000, active = true } = {}
) {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  // A new list (e.g. a different service picked) starts again from the beginning.
  useEffect(() => {
    setText("");
    setIsDeleting(false);
    setWordIndex(0);
  }, [words]);

  useEffect(() => {
    if (!active || !words || words.length === 0) return undefined;

    const currentWord = words[wordIndex % words.length];
    let timeout;

    if (!isDeleting) {
      timeout =
        text.length < currentWord.length
          ? setTimeout(() => setText(currentWord.slice(0, text.length + 1)), typingSpeed)
          : setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (text.length > 0) {
      timeout = setTimeout(() => setText(currentWord.slice(0, text.length - 1)), deletingSpeed);
    } else {
      setIsDeleting(false);
      setWordIndex((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration, active]);

  return text;
}
