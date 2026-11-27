'use client';

import { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { InfiniteSlider } from './InfiniteSlider';
import { useScrollEntrance } from './useScrollEntrance';

const CAPABILITIES = [
  'AI Products',
  'Backend Systems',
  'Frontend',
  'Mobile Apps',
  'Landing Pages',
  'MVP Launches',
  'Automation',
];

/** Repeat the list so the marquee never shows a gap on wide screens. */
const MARQUEE_REPEATS = 4;
const MARQUEE_ITEMS = Array.from({ length: MARQUEE_REPEATS }, () => CAPABILITIES).flat();

/**
 * "What we build": as the section scrolls into view, the heading fades and
 * settles in, then the capability pills rise up into place. The section is
 * only as tall as its content, so there is no pinned scrolling or blank space.
 */
export default function CapabilityScroller() {
  const sectionRef = useRef(null);
  const progress = useScrollEntrance(sectionRef);

  const introOpacity = useTransform(progress, [0, 0.55], [0, 1]);
  const introScale = useTransform(progress, [0, 0.55], [0.96, 1]);

  const pillsOpacity = useTransform(progress, [0.3, 1], [0, 1]);
  const pillsY = useTransform(progress, [0.3, 1], [90, 0]);
  const pillsScale = useTransform(progress, [0.3, 1], [0.95, 1]);

  return (
    <section className="capability-section" aria-label="Capabilities" ref={sectionRef}>
      <motion.div className="section-intro" style={{ opacity: introOpacity, scale: introScale }}>
        <h2>What we build</h2>
        <p>Whatever your idea needs, we design it, build it, and bring it to life.</p>
      </motion.div>

      <motion.div
        className="capability-carousel"
        style={{ opacity: pillsOpacity, y: pillsY, scale: pillsScale }}
      >
        <div className="carousel-track">
          <InfiniteSlider gap={20} speed={80} speedOnHover={20}>
            {MARQUEE_ITEMS.map((capability, idx) => (
              <span key={`${capability}-${idx}`} className="carousel-pill">
                {capability}
              </span>
            ))}
          </InfiniteSlider>
        </div>
      </motion.div>
    </section>
  );
}
