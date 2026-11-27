'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Caveat } from 'next/font/google';
import { CODE_LINES, STATS } from './about-content';

const handwriting = Caveat({ subsets: ['latin'], weight: ['500', '700'], display: 'swap' });

/** Visuals replay each time they scroll back into view. */
const VIEWPORT = { once: false, amount: 0.35 };
const EASE = [0.2, 0.9, 0.25, 1];

/** The same browser window in every stage: the "product" being built. */
function BrowserFrame({ dark = false, children }) {
  return (
    <div className={`about-frame ${dark ? 'about-frame-dark' : ''}`}>
      <div className="about-frame-bar">
        <span /><span /><span />
        <div className="about-frame-url">lifestyleplusai.com/your-idea</div>
      </div>
      <div className="about-frame-body">{children}</div>
    </div>
  );
}

/** Pen strokes that draw themselves, plus a sticky note with the date. */
export function SketchVisual() {
  const reduce = useReducedMotion();
  const draw = (delay) => ({
    initial: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    whileInView: { pathLength: 1, opacity: 1 },
    viewport: VIEWPORT,
    transition: { duration: 1.1, delay, ease: 'easeInOut' },
  });
  return (
    <BrowserFrame>
      <svg className="about-sketch" viewBox="0 0 400 260" fill="none" stroke="#1f2937" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <motion.path d="M22 26 C120 22 280 30 378 25" {...draw(0)} />
        <motion.path d="M24 48 C60 46 90 50 120 47" {...draw(0.2)} />
        <motion.path d="M30 78 C30 150 28 190 31 232 C130 236 250 230 372 234 C374 170 370 120 373 78 C260 75 130 82 30 78 Z" {...draw(0.35)} />
        <motion.path d="M56 110 C110 106 160 112 214 108" {...draw(0.8)} />
        <motion.path d="M56 132 C100 130 140 134 180 131" {...draw(0.95)} />
        <motion.path d="M58 170 C80 166 110 172 140 168 C142 190 140 200 141 210 C110 213 80 208 57 211 Z" {...draw(1.1)} />
        <motion.path d="M250 120 C300 96 340 120 330 160 C322 196 262 200 246 170 C232 146 236 128 250 120" stroke="#dc2626" {...draw(1.3)} />
        <motion.path d="M200 205 C225 196 238 186 250 172 M250 172 L236 175 M250 172 L247 186" stroke="#dc2626" {...draw(1.6)} />
      </svg>
      <motion.p
        className={`about-scribble ${handwriting.className}`}
        initial={{ opacity: reduce ? 1 : 0 }}
        whileInView={{ opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ delay: 1.6, duration: 0.5 }}
      >
        the problem
      </motion.p>
      <motion.div
        className={`about-sticky ${handwriting.className}`}
        initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : -16, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: -4 }}
        viewport={VIEWPORT}
        transition={{ delay: 0.5, duration: 0.6, ease: EASE }}
      >
        May 2025
        <span>a client, a problem, a new studio</span>
      </motion.div>
    </BrowserFrame>
  );
}

const WIREFRAME_BLOCKS = [
  { className: 'wf-nav', label: null },
  { className: 'wf-hero', label: 'your problem' },
  { className: 'wf-card wf-card-a', label: 'design' },
  { className: 'wf-card wf-card-b', label: 'lean team' },
  { className: 'wf-button', label: null },
];

/** Grey blocks that snap into a layout one after another. */
export function WireframeVisual() {
  const reduce = useReducedMotion();
  return (
    <BrowserFrame>
      <div className="about-wireframe">
        {WIREFRAME_BLOCKS.map((block, i) => (
          <motion.div
            key={block.className}
            className={`wf-block ${block.className}`}
            initial={{ opacity: reduce ? 1 : 0, scale: reduce ? 1 : 0.85, y: reduce ? 0 : 12 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 + i * 0.14 }}
          >
            {block.label && <span>{block.label}</span>}
          </motion.div>
        ))}
      </div>
    </BrowserFrame>
  );
}

/** Code that types itself out, line by line (the editor triggers once, lines follow in order). */
export function CodeVisual() {
  const reduce = useReducedMotion();
  const editor = {
    hidden: {},
    shown: { transition: { staggerChildren: reduce ? 0 : 0.22, delayChildren: 0.2 } },
  };
  const line = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
    shown: { opacity: 1, clipPath: 'inset(0 0% 0 0)', transition: { duration: 0.45, ease: 'linear' } },
  };
  return (
    <BrowserFrame dark>
      <motion.pre
        className="about-code"
        aria-label="The studio, described as code"
        variants={editor}
        initial="hidden"
        whileInView="shown"
        viewport={VIEWPORT}
      >
        {CODE_LINES.map((tokens, i) => (
          <motion.div key={i} className="about-code-line" variants={line}>
            <span className="about-code-num">{i + 1}</span>
            {tokens.map(([kind, text], j) => (
              <span key={j} className={`tok-${kind}`}>{text}</span>
            ))}
            {i === CODE_LINES.length - 1 && <span className="about-code-cursor" aria-hidden="true" />}
          </motion.div>
        ))}
      </motion.pre>
    </BrowserFrame>
  );
}

/** The finished product: colour, numbers and a "deployed" toast. */
export function LaunchVisual() {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: VIEWPORT,
    transition: { duration: 0.6, delay, ease: EASE },
  });
  return (
    <BrowserFrame dark>
      <div className="about-launch">
        <motion.p className="about-launch-kicker" {...rise(0.1)}>Now live</motion.p>
        <motion.h3 className="about-launch-title" {...rise(0.2)}>Your idea, shipped.</motion.h3>
        <div className="about-launch-stats">
          {STATS.map((stat, i) => (
            <motion.div key={stat.label} className="about-launch-stat" {...rise(0.35 + i * 0.12)}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </motion.div>
          ))}
        </div>
        <motion.div
          className="about-toast"
          initial={{ opacity: reduce ? 1 : 0, y: reduce ? 0 : 20, scale: reduce ? 1 : 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={VIEWPORT}
          transition={{ delay: 1, type: 'spring', stiffness: 300, damping: 22 }}
        >
          <span aria-hidden="true">✓</span> Deployed to production
        </motion.div>
      </div>
    </BrowserFrame>
  );
}
