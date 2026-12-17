'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useTransform } from 'framer-motion';
import localFont from 'next/font/local';
import { InfiniteSlider } from './InfiniteSlider';
import { useScrollEntrance } from './useScrollEntrance';

// Rent-O-Infra's mark is just their site's wordmark: bold Inter, tight tracking.
// Self-hosted (Inter is OFL-licensed) so the build never depends on Google Fonts.
const inter = localFont({ src: './fonts/inter-700-latin.woff2', weight: '700', display: 'swap' });

const LOGO_GAP_PX = 72;
const LOGO_SPEED = 40;
const LOGO_SPEED_ON_HOVER = 14;

/**
 * Logos are pre-sized webp files in /public/trusted: a white-on-transparent one that reads on black.
 * Logos with a `color` flag also have a real-colour twin (same size, transparent background) that
 * fades in on hover. The others (Burger Seigneur, AIQAH, SA) are white or dark, so they stay white.
 */
const LOGOS = [
  { name: 'Rent-O-Infra', text: true },
  { name: 'ABM', file: 'abm', width: 128, height: 128, color: true },
  { name: 'Zam Zam Restaurant', file: 'zamzam', width: 126, height: 126, color: true },
  { name: 'Burger Seigneur', file: 'burger-seigneur', width: 558, height: 128 },
  { name: 'AIQAH', file: 'aiqah', width: 268, height: 69 },
  { name: 'LPCC', file: 'lpcc', width: 102, height: 117, color: true },
  { name: 'SA', file: 'sa', width: 69, height: 63 },
  { name: 'Mise', file: 'mise', width: 116, height: 128, color: true },
];

/** Header and logos arrive the same way as the "What we build" section. */
export default function TrustedBy() {
  const sectionRef = useRef(null);
  const progress = useScrollEntrance(sectionRef);
  const introOpacity = useTransform(progress, [0, 0.55], [0, 1]);
  const introScale = useTransform(progress, [0, 0.55], [0.96, 1]);
  const logosOpacity = useTransform(progress, [0.3, 1], [0, 1]);
  const logosY = useTransform(progress, [0.3, 1], [40, 0]);

  return (
    <section id="trusted" className="trusted" aria-label="Brands we've built with" ref={sectionRef}>
      <motion.div className="section-intro" style={{ opacity: introOpacity, scale: introScale }}>
        <h2>Brands we&apos;ve built with</h2>
      </motion.div>
      <motion.div className="trusted-logos" style={{ opacity: logosOpacity, y: logosY }}>
        <InfiniteSlider className="trusted-track" gap={LOGO_GAP_PX} speed={LOGO_SPEED} speedOnHover={LOGO_SPEED_ON_HOVER}>
          {LOGOS.map(({ name, file, width, height, color, text }) => (
          <span key={name} className={`trusted-logo ${color || text ? "trusted-logo--reacts" : ""}`}>
            {text ? (
              <span className={`trusted-wordmark ${inter.className}`}>{name}</span>
            ) : (
              <span className="trusted-logo-stack">
                <Image src={`/trusted/${file}.webp`} alt={name} width={width} height={height} unoptimized className="trusted-logo-img" />
                {color && (
                  <Image src={`/trusted/${file}-color.webp`} alt="" aria-hidden="true" width={width} height={height} unoptimized className="trusted-logo-img trusted-logo-img--color" />
                )}
              </span>
            )}
          </span>
        ))}
        </InfiniteSlider>
      </motion.div>
    </section>
  );
}
