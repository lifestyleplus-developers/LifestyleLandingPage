'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CTA, INTRO, SISTER_COMPANY, STAGES } from './about-content';
import { CodeVisual, LaunchVisual, SketchVisual, WireframeVisual } from './StageVisuals';
import ContactForm from '../ContactForm';

const VISUALS = { sketch: SketchVisual, wireframe: WireframeVisual, code: CodeVisual, launch: LaunchVisual };
const DARK_STAGES = new Set(['code', 'launch']);
/** A stage counts as "current" while it covers the middle band of the screen. */
const ACTIVE_BAND = '-45% 0px -45% 0px';

function useActiveStage(refs) {
  const [active, setActive] = useState(STAGES[0].id);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.dataset.stage)),
      { rootMargin: ACTIVE_BAND }
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [refs]);
  return active;
}

/** Past the last stage (the closing form) the tracker steps out of the way. */
const END_ID = 'cta';

function StageTracker({ active }) {
  const activeIndex = STAGES.findIndex((s) => s.id === active);
  const finished = active === END_ID;
  return (
    <nav
      className={`about-tracker ${DARK_STAGES.has(active) || finished ? 'is-dark' : ''} ${finished ? 'is-hidden' : ''}`}
      aria-label="Story stages"
      aria-hidden={finished || undefined}
    >
      {STAGES.map((stage, i) => (
        <a
          key={stage.id}
          href={`#${stage.id}`}
          className={`about-tracker-step ${i <= activeIndex ? 'is-done' : ''} ${i === activeIndex ? 'is-current' : ''}`}
          aria-current={i === activeIndex ? 'step' : undefined}
        >
          {stage.label}
        </a>
      ))}
    </nav>
  );
}

function StageText({ stage }) {
  const reduce = useReducedMotion();
  const rise = (delay) => ({
    initial: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 32 },
    whileInView: { opacity: 1, y: 0 },
    // Replays every time the stage scrolls back into view, up or down.
    viewport: { once: false, amount: 0.3 },
    transition: { duration: 0.9, delay, ease: [0.2, 0.9, 0.25, 1] },
  });
  return (
    <div className="about-stage-text">
      <motion.p className="about-stage-number" {...rise(0)}>{stage.number} · {stage.label}</motion.p>
      <motion.h2 className="about-stage-title" {...rise(0.08)}>{stage.title}</motion.h2>
      {stage.body.map((para, i) => (
        <motion.p key={i} className="about-stage-body" {...rise(0.16 + i * 0.08)}>{para}</motion.p>
      ))}
      {stage.nameNote && (
        <motion.p className="about-stage-body" {...rise(0.3)}>
          {stage.nameNote.before}
          <a href={SISTER_COMPANY.url} target="_blank" rel="noopener noreferrer" className="about-link">
            {SISTER_COMPANY.name}
          </a>
          {stage.nameNote.after}
        </motion.p>
      )}
      {stage.points && (
        <motion.ul className="about-points" {...rise(0.3)}>
          {stage.points.map((point) => <li key={point}>{point}</li>)}
        </motion.ul>
      )}
    </div>
  );
}

/**
 * The About page as a build log: the story moves through the four stages of
 * turning an idea into software, and the browser window on the right is
 * "built" alongside it.
 */
export default function AboutJourney() {
  const stageRefs = useRef([]);
  const active = useActiveStage(stageRefs);
  const reduce = useReducedMotion();

  return (
    <main className="about-page">
      <section className="about-intro">
        <motion.h1 className="about-intro-title" initial={{ opacity: 0, y: reduce ? 0 : 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
          {INTRO.title}
        </motion.h1>
        <motion.p className="about-intro-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.35 }}>
          {INTRO.lead}
        </motion.p>
      </section>

      <StageTracker active={active} />

      {STAGES.map((stage, i) => {
        const Visual = VISUALS[stage.id];
        return (
          <section
            key={stage.id}
            id={stage.id}
            data-stage={stage.id}
            ref={(el) => { stageRefs.current[i] = el; }}
            className={`about-stage about-stage-${stage.id}`}
          >
            <div className="about-stage-grid">
              <StageText stage={stage} />
              <div className="about-stage-visual"><Visual /></div>
            </div>
          </section>
        );
      })}

      <section className="about-cta" data-stage={END_ID} ref={(el) => { stageRefs.current[STAGES.length] = el; }}>
        <h2 className="about-cta-title">{CTA.title}</h2>
        <p className="about-cta-lead">{CTA.lead}</p>
        <div className="about-cta-form">
          <ContactForm glass />
        </div>
      </section>
    </main>
  );
}
