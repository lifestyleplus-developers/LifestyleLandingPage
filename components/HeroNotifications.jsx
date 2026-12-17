'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useLenis } from 'lenis/react';
import NotificationStack, { INTRO_NOTIFICATIONS } from './NotificationStack';

/** Fired by the site loader once it has left the screen. */
export const INTRO_DONE_EVENT = 'lifestyle:intro-done';

/** Pause after the loader leaves, then the gap between each message. */
const FIRST_DELAY_MS = 800;
const STEP_MS = 1800;
const LAST_INDEX = INTRO_NOTIFICATIONS.length - 1;
const PROJECTS_SELECTOR = '#projects';
const SCROLL_SECONDS = 1.4;
/** Once the last message has landed, the stack gives one small bounce to hint that it can be tapped. */
const NUDGE_DELAY_MS = 1400;

const preloaded = [];

/** Starts fetching the portraits so they're cached before the first card appears. */
function preloadAvatars() {
  if (preloaded.length) return;
  INTRO_NOTIFICATIONS.forEach(({ avatar }) => {
    const image = new window.Image();
    image.decoding = 'async';
    image.src = avatar;
    preloaded.push(image); // held so the decoded image isn't dropped before it's used
  });
}

/**
 * Plays the service notifications inside the hero once the loader has gone.
 * The stack then stays put; tapping it fans every notification out like a
 * phone's lock screen, tapping a card in the fanned-out list scrolls down to
 * the projects, and tapping anywhere outside the cards (or Escape) folds it
 * back. Renders nothing when there was no loader (deep links).
 */
export default function HeroNotifications() {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [nudge, setNudge] = useState(false);
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();

  // Mounts with the page, so this runs while the greeting loader is still showing.
  useEffect(preloadAvatars, []);

  useEffect(() => {
    let timer;
    const start = () => {
      timer = window.setTimeout(() => setStarted(true), FIRST_DELAY_MS);
    };
    window.addEventListener(INTRO_DONE_EVENT, start, { once: true });
    return () => {
      window.removeEventListener(INTRO_DONE_EVENT, start);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!started || index >= LAST_INDEX) return undefined;
    const timer = window.setTimeout(() => setIndex((current) => current + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [started, index]);

  // One bounce, once, after the last message arrives (skipped if they've already tapped it).
  useEffect(() => {
    if (!started || index < LAST_INDEX || reduceMotion) return undefined;
    const timer = window.setTimeout(() => setNudge(true), NUDGE_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [started, index, reduceMotion]);

  useEffect(() => {
    if (!expanded) return undefined;
    const collapse = () => setExpanded(false);
    const onKey = (event) => event.key === 'Escape' && collapse();
    const onPointer = (event) => !event.target.closest('.notif-card') && collapse();
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [expanded]);

  // First tap fans the stack out; tapping a card in the list opens the projects.
  const activate = () => {
    if (!expanded) {
      setNudge(false);
      setExpanded(true);
      return;
    }
    setExpanded(false);
    const target = document.querySelector(PROJECTS_SELECTOR);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { duration: SCROLL_SECONDS });
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (!started) return null;

  return (
    <div className={`hero-notifs ${expanded ? 'hero-notifs-open' : ''}`}>
      <div
        className={`hero-notifs-hit ${nudge && !expanded ? 'hero-notifs-nudge' : ''}`}
        onAnimationEnd={() => setNudge(false)}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        aria-label={expanded ? 'See our projects' : 'Show all notifications'}
        onClick={(event) => event.target.closest('.notif-card') && activate()}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            activate();
          }
        }}
      >
        <NotificationStack index={index} expanded={expanded} />
      </div>
    </div>
  );
}
