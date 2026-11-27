"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useTransform } from "framer-motion";
import { useScrollEntrance } from "./useScrollEntrance";

/** Heading: same timing as the Projects heading — done once it reaches 40% down the screen. */
const HEADING_OFFSET = ["start 85%", "center 40%"];

/**
 * Image: rises as its top moves up the screen, done just past the middle.
 * The footer ends the page, so this end point is chosen to stay reachable.
 */
const IMAGE_OFFSET = ["start 95%", "start 55%"];

/** Corner radius the footer image starts with before it opens out to full width. */
const IMAGE_START_RADIUS = 32;

/**
 * Contact section, animated as you scroll like the Projects and "What we build"
 * headings: the heading fades and grows in as it rises into view, then the
 * footer image rises up and opens out to the full width. Each part follows its
 * own position on screen, so the motion happens where you are looking.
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
  const imageRadius = useTransform(imageProgress, [0, 1], [IMAGE_START_RADIUS, 0]);

  return (
    <footer id="contact" className="w-full m-0 p-0 flex flex-col items-center bg-white">
      {/* Title Section (Above the image) */}
      <motion.div
        ref={headingRef}
        className="w-full flex flex-col items-center justify-center pt-16 pb-12 px-6 text-center"
        style={{ opacity: introOpacity, scale: introScale }}
      >
        <div className="footer-contact-block m-0" style={{ "--text": "#000000" }}>
          <h2 className="m-0">Contact Us</h2>
        </div>
        <p className="text-black/80 mt-2 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
          Every product we’ve built started with a simple message.
        </p>
      </motion.div>

      {/* Image Section */}
      <motion.div
        ref={imageRef}
        className="w-full relative m-0 p-0 block leading-none overflow-hidden"
        style={{
          "--text": "#ffffff",
          "--muted": "rgba(255,255,255,0.7)",
          opacity: imageOpacity,
          y: imageY,
          scale: imageScale,
          borderTopLeftRadius: imageRadius,
          borderTopRightRadius: imageRadius
        }}
      >
        <Image
          src="/footer.png"
          alt="Footer Illustration"
          width={1670}
          height={653}
          className="w-full h-[26rem] md:h-auto object-cover block m-0 p-0 border-none outline-none align-bottom"
        />
        <div className="absolute inset-0 backdrop-blur-[4px] bg-black/30 z-10 pointer-events-none"></div>

        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center">
          <div className="footer-contact-block max-w-2xl mx-auto flex flex-col items-center">
            <p className="text-[var(--text)] mb-6 text-lg leading-relaxed font-medium drop-shadow-md">
              If you have an idea, a problem, or even just curiosity—reach out.
              We’ll figure it out together.
            </p>
            <div className="footer-contact-list mt-2">
              <a href="tel:+917204094741" className="text-[var(--text)] hover:text-white/80 transition-colors drop-shadow-md">+91-7204094741</a>
              <a href="mailto:lpluslabs@gmail.com" className="text-[var(--text)] hover:text-white/80 transition-colors drop-shadow-md">lpluslabs@gmail.com</a>
              <span className="text-[var(--text)] drop-shadow-md">Bengaluru, India</span>
            </div>
          </div>
          <p className="absolute bottom-6 text-[var(--muted)] text-sm m-0 leading-none tracking-wide drop-shadow-md">
            © {new Date().getFullYear()} Lifestyle + AI
          </p>
        </div>
      </motion.div>
    </footer>
  );
}
