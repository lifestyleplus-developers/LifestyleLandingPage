'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatedBackground } from './AnimatedBackground';
import { ReactLenis } from 'lenis/react';

const GREETINGS = [
  'Hello',
  'السلام علیکم',
  'नमस्ते',
  'কেমন আছেন',
  'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ',
  'નમસ્તે',
  'নমস্কার',
  'নমস্কাৰ',
  'ꯈꯨꯔꯨꯝꯖꯔꯤ',
  'ନମସ୍କାର',
  'வணக்கம்',
  'నమస్కారం',
  'ನಮಸ್ಕಾರ',
  'നമസ്കാരം',
];

const GREETING_STEP_MS = 150;
const LOGO_HOLD_MS = 420;
const EXIT_MS = 520;

const WifiIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"></path><path d="M1.42 9a16 16 0 0 1 21.16 0"></path><path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path><line x1="12" y1="20" x2="12.01" y2="20"></line></svg>
);

const BluetoothIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"></polyline></svg>
);

const HeadphonesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
);

function LiveClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return <span className="mac-clock">{time}</span>;
}

export default function SiteFrame({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);
  const [loaderPhase, setLoaderPhase] = useState('greetings');
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const loaderPathRef = useRef(null);
  const finishRef = useRef(() => {});

  const loaderCurve = useMemo(() => {
    if (typeof window === 'undefined') {
      return 'M0 0 L0 0 L0 0 Q0 0 0 0 L0 0';
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    return `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + 300} 0 ${height} L0 0`;
  }, [loading]);

  useEffect(() => {
    finishRef.current = () => {
      setLoading(false);
      window.setTimeout(() => {
        document.body.classList.remove('is-loading');
      }, EXIT_MS);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-loading', loading);
  }, [loading]);

  useEffect(() => {
    if (!loading) {
      return;
    }

    document.body.classList.add('is-loading');
    let stepTimer;
    let logoTimer;
    let exitTimer;

    stepTimer = window.setInterval(() => {
      setGreetingIndex((current) => {
        if (current >= GREETINGS.length - 1) {
          window.clearInterval(stepTimer);
          logoTimer = window.setTimeout(() => {
            setLoaderPhase('logo');
            exitTimer = window.setTimeout(() => {
              setLoaderPhase('exit');
              finishRef.current();
            }, LOGO_HOLD_MS);
          }, GREETING_STEP_MS);
          return current;
        }

        return current + 1;
      });
    }, GREETING_STEP_MS);

    return () => {
      window.clearInterval(stepTimer);
      window.clearTimeout(logoTimer);
      window.clearTimeout(exitTimer);
    };
  }, [loading]);

  useEffect(() => {
    if (!loading || loaderPhase !== 'exit') {
      return;
    }

    const path = loaderPathRef.current;
    if (!path) {
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    const baseCurve = `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height} 0 ${height} L0 0`;
    const start = performance.now();
    let rafId = 0;

    const animate = (now) => {
      const progress = Math.min((now - start) / 380, 1);
      const eased = 1 - (1 - progress) ** 3;
      const controlY = height + 300 * (1 - eased);
      path.setAttribute('d', `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${controlY} 0 ${height} L0 0`);

      if (progress < 1) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        path.setAttribute('d', baseCurve);
      }
    };

    const kickoff = window.setTimeout(() => {
      rafId = window.requestAnimationFrame(animate);
    }, 80);

    return () => {
      window.clearTimeout(kickoff);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [loaderPhase, loading]);

  useEffect(() => {
    if (!loading) {
      return;
    }

    const syncCurve = () => {
      const path = loaderPathRef.current;
      if (!path) {
        return;
      }

      const width = window.innerWidth;
      const height = window.innerHeight;
      path.setAttribute('d', `M0 0 L${width} 0 L${width} ${height} Q${width / 2} ${height + 300} 0 ${height} L0 0`);
    };

    syncCurve();
    window.addEventListener('resize', syncCurve, { passive: true });
    return () => window.removeEventListener('resize', syncCurve);
  }, [loading]);



  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      window.addEventListener('keydown', handleEsc);
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll('.reveal'));
    if (prefersReduced) {
      targets.forEach((node) => node.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    const cards = Array.from(document.querySelectorAll('.skill-card'));
    if (!cards.length) return;

    let rafId = 0;
    let mouseX = 0;
    let mouseY = 0;

    const update = () => {
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-1, Math.min(1, (mouseX - cx) / rect.width));
        const dy = Math.max(-1, Math.min(1, (mouseY - cy) / rect.height));
        card.style.setProperty('--px', dx.toFixed(3));
        card.style.setProperty('--py', dy.toFixed(3));
      });
      rafId = 0;
    };

    const onMove = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return (
    <ReactLenis root>
      {loading ? (
        <div className={`page-loader page-loader-${loaderPhase}`} aria-hidden={!loading}>
          <div className="loader-copy-wrap">
            {loaderPhase === 'logo' || loaderPhase === 'exit' ? (
              <div className="loader-brand">
                <Image
                  src="/lifestyle logo.svg"
                  alt="Lifestyle + AI"
                  width={320}
                  height={86}
                  className="loader-logo"
                  priority
                />
              </div>
            ) : (
              <p className="loader-copy">{GREETINGS[greetingIndex]}</p>
            )}
          </div>
          <svg className="loader-curve" aria-hidden="true">
            <path ref={loaderPathRef} d={loaderCurve} />
          </svg>
        </div>
      ) : null}

      <header className="site-header-bar mac-style-nav">
        <nav className="site-header-nav" aria-label="Primary">
          {/* Desktop Left */}
          <div className="site-header-nav-left nav-desktop-only">
            <a href="#projects" className="nav-desktop">projects</a>
            <a href="#contact" className="nav-desktop">contact</a>
          </div>

          {/* Center Brand */}
          <a href="#about" className="site-header-brand" aria-label="Lifestyle + AI">
            <Image
              src="/Lifestyle logo light version (Email Header).png"
              alt="Lifestyle + AI"
              width={160}
              height={42}
              className="site-header-brand-image"
            />
          </a>

          {/* Desktop Right / System Tray */}
          <div className="site-header-nav-right nav-desktop-only">
            <div className="mac-status-tray">
              <span className="mac-icon"><WifiIcon /></span>
              <span className="mac-icon"><BluetoothIcon /></span>
              <span className="mac-icon"><HeadphonesIcon /></span>
              <LiveClock />
            </div>
          </div>

          {/* Mobile Right / Hamburger */}
          <div className="site-header-nav-right nav-mobile-only">
            <button
              className={`nav-mobile-toggle ${menuOpen ? 'nav-mobile-toggle-open' : ''}`}
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              <span className="hamburger-line" />
              <span className="hamburger-line" />
              <span className="hamburger-line" />
            </button>
          </div>
        </nav>

        {/* Mobile dropdown navigation */}
        <div
          className={`nav-dropdown ${menuOpen ? 'nav-dropdown-open' : ''}`}
          onClick={() => setMenuOpen(false)}
        >
          <nav
            className="nav-dropdown-menu"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile navigation"
          >
            <a
              href="#projects"
              className="nav-dropdown-link"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>
            <a
              href="#about"
              className="nav-dropdown-link"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>
            <a
              href="#contact"
              className="nav-dropdown-link"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>
          </nav>
        </div>
      </header>

      <div className={`site-shell ${loading ? 'site-shell-loading' : ''}`}>
        {children}
      </div>


    </ReactLenis>
  );
}
