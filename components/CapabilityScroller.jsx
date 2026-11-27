'use client';

import { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Monitor, PanelsTopLeft, Rocket, Server, Smartphone, Sparkles, Workflow } from 'lucide-react';
import { InfiniteSlider } from './InfiniteSlider';
import { useScrollEntrance } from './useScrollEntrance';

const CAPABILITIES = [
  { label: 'AI Products', Icon: Sparkles },
  { label: 'Backend Systems', Icon: Server },
  { label: 'Frontend', Icon: Monitor },
  { label: 'Mobile Apps', Icon: Smartphone },
  { label: 'Landing Pages', Icon: PanelsTopLeft },
  { label: 'MVP Launches', Icon: Rocket },
  { label: 'Automation', Icon: Workflow },
];
const ICON_SIZE = 18;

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
  const pillsY = useTransform(progress, [0.3, 1], [40, 0]);

  return (
    <section className="capability-section" aria-label="Capabilities" ref={sectionRef}>
      <motion.div className="section-intro" style={{ opacity: introOpacity, scale: introScale }}>
        <h2>What we build</h2>
        <p>Whatever your idea needs, we design it, build it, and bring it to life.</p>
      </motion.div>

      <motion.div
        className="capability-carousel"
        style={{ opacity: pillsOpacity, y: pillsY }}
      >
        <div className="capability-band">
          <InfiniteSlider gap={64} speed={60} speedOnHover={20}>
            {MARQUEE_ITEMS.map(({ label, Icon }, idx) => (
              <span key={`${label}-${idx}`} className="capability-item">
                <Icon size={ICON_SIZE} strokeWidth={1.75} aria-hidden="true" />
                <span className="capability-item-label">{label}</span>
              </span>
            ))}
          </InfiniteSlider>
        </div>
      </motion.div>
    </section>
  );
}
