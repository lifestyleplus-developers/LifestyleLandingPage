"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useTransform } from "framer-motion";
import { useScrollEntrance } from "./useScrollEntrance";
import ContactForm from "./ContactForm";

/** Heading: same timing as the Projects heading — done once it reaches 40% down the screen. */
const HEADING_OFFSET = ["start 85%", "center 40%"];

/**
 * Image: rises as its top moves up the screen, done just past the middle.
 * The footer ends the page, so this end point is chosen to stay reachable.
 */
const IMAGE_OFFSET = ["start 95%", "start 55%"];

/**
 * Contact section, animated as you scroll like the Projects and "What we build"
 * headings: the heading fades and grows in as it rises into view, then the
 * footer image rises and settles in. Each part follows its own position on
 * screen, so the motion happens where you are looking. Only opacity and
 * transform animate, and the image is pre-blurred, so scrolling stays smooth.
 */
export default function ContactSection() {
  const headingRef = useRef(null);
  const imageRef = useRef(null);
  const headingProgress = useScrollEntrance(headingRef, HEADING_OFFSET);
  const imageProgress = useScrollEntrance(imageRef, IMAGE_OFFSET);

  const introOpacity = useTransform(headingProgress, [0, 1], [0, 1]);
  const introScale = useTransform(headingProgress, [0, 1], [0.96, 1]);

  const imageOpacity = useTransform(imageProgress, [0, 1], [0, 1]);
  const imageY = useTransform(imageProgress, [0, 1], [90, 0]);
  const imageScale = useTransform(imageProgress, [0, 1], [0.95, 1]);

  return (
    <footer id="contact" className="w-full m-0 p-0 flex flex-col items-center bg-white">
      {/* Title Section (Above the image) */}
      <motion.div
        ref={headingRef}
        className="w-full flex flex-col items-center justify-center pt-16 pb-12 px-6 text-center"
        style={{ opacity: introOpacity, scale: introScale }}
      >
        <div className="footer-contact-block m-0" style={{ "--text": "#000000" }}>
          <h2 className="m-0">Let&apos;s build yours.</h2>
        </div>
        <p className="text-black/65 mt-2 text-base md:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
          Every product we’ve built started with a simple message.
        </p>
      </motion.div>

      {/* Image Section */}
      <motion.div
        ref={imageRef}
        className="w-full relative m-0 p-0 overflow-hidden flex flex-col justify-center min-h-[560px] md:aspect-[1670/653]"
        style={{
          "--text": "#ffffff",
          "--muted": "rgba(255,255,255,0.7)",
          opacity: imageOpacity,
          y: imageY,
          scale: imageScale,
          willChange: "transform, opacity"
        }}
      >
        <Image
          src="/footer-blurred.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>

        {/* Enquiry form, centred on the image; the image grows to fit it on small screens. */}
        <div id="enquiry" className="relative z-20 flex items-center justify-center px-5 pt-16 pb-20">
          <div className="w-full max-w-[460px]">
            <ContactForm glass />
          </div>
        </div>

        <p className="absolute bottom-6 inset-x-0 z-20 text-center text-[var(--muted)] text-sm m-0 leading-none tracking-wide drop-shadow-md">
          © {new Date().getFullYear()} Lifestyle + AI
        </p>
      </motion.div>
    </footer>
  );
}
