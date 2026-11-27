'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useTransform } from 'framer-motion';
import { useScrollEntrance } from './useScrollEntrance';
import { STATS } from './about/about-content';

/**
 * Short "who we are" block on the home page, linking to the full story at /about.
 * Fades and settles in on scroll like the other home sections.
 */
export default function AboutBrief() {
  const sectionRef = useRef(null);
  const progress = useScrollEntrance(sectionRef);
  const opacity = useTransform(progress, [0, 0.6], [0, 1]);
  const scale = useTransform(progress, [0, 0.6], [0.96, 1]);
  const statsY = useTransform(progress, [0.25, 1], [40, 0]);
  const statsOpacity = useTransform(progress, [0.25, 1], [0, 1]);

  return (
    <section id="studio" ref={sectionRef} className="about-brief" aria-labelledby="about-brief-title">
      <motion.div className="about-brief-intro" style={{ opacity, scale }}>
        <h2 id="about-brief-title">A lean, AI-first studio.</h2>
        <p>
          Lifestyle+AI began in May 2025, when a client brought us a problem worth solving. Since then our small
          team and in-house designers have been turning ideas into software, giving every client&apos;s problem
          the attention it deserves.
        </p>
      </motion.div>

      <motion.ul className="about-brief-stats" style={{ opacity: statsOpacity, y: statsY }}>
        {STATS.map((stat) => (
          <li key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </li>
        ))}
      </motion.ul>

      <motion.div style={{ opacity: statsOpacity }}>
        <Link href="/about" className="about-brief-link">
          Read our story <span aria-hidden="true">→</span>
        </Link>
      </motion.div>
    </section>
  );
}
