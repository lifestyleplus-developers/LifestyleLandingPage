'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatedBackground } from './AnimatedBackground';
import { ReactLenis } from 'lenis/react';
import ControlCenterToggleIcon from './ControlCenterToggleIcon';
import GlassTile from './GlassTile';
import NowPlayingCard from './NowPlayingCard';
import { INTRO_DONE_EVENT } from './HeroNotifications';

/** Scroll distance (px) after which the header switches from transparent to white. */
const HEADER_SOLID_AFTER_PX = 8;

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
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 21L15.6 16.2C14.6 15.45 13.35 15 12 15C10.65 15 9.4 15.45 8.4 16.2L12 21ZM12 3C7.95 3 4.21 4.34 1.2 6.6L3 9C5.5 7.12 8.62 6 12 6C15.38 6 18.5 7.12 21 9L22.8 6.6C19.79 4.34 16.05 3 12 3ZM12 9C9.3 9 6.81 9.89 4.8 11.4L6.6 13.8C8.1 12.67 10 12 12 12C14 12 15.9 12.67 17.4 13.8L19.2 11.4C17.19 9.89 14.7 9 12 9Z" />
  </svg>
);

const BluetoothIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"></polyline></svg>
);

const HeadphonesIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"></path><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"></path></svg>
);

const CheckIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
);

const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);

const BatteryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="7" width="17" height="10" rx="3" />
    <path d="M22 10V14" strokeLinecap="round" />
    <path d="M12.5 9L9.5 13.5H12.5L11.5 16L14.5 11.5H11.5L12.5 9Z" fill="currentColor" stroke="none" />
  </svg>
);

function LiveClockMobile() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      setTime(new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: true }));
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);
  return <span className="mcc-time">{time}</span>;
}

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

  return (
    <span className="mac-clock has-popup">
      {time}
      <GlassTile className="status-popup">
        <span className="status-popup-text">Bangalore, India</span>
        <CheckIcon />
      </GlassTile>
    </span>
  );
}

function NowPlayingWidget() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
      const audio = new Audio('/iPod Touch Ninajirachi.mp3');
      audio.loop = true;
      audio.addEventListener('timeupdate', () => {
        if (audio.currentTime >= 197) {
          audio.currentTime = 0;
          audio.play();
        }
      });
      audioRef.current = audio;
    }
  }, []);

  const togglePlay = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <span className="mac-icon has-popup" onClick={togglePlay}>
      <HeadphonesIcon />
      <GlassTile className="now-playing-popup">
        <div className="now-playing-cover">
          <Image src="/ninajirachi_cover.jpg" alt="Ice U Out by Ninajirachi" width={22} height={22} />
        </div>
        <div className="now-playing-info">
          <span className="now-playing-title">iPod Touch</span>
        </div>
        <div className={`now-playing-wave ${isPlaying ? 'animated' : ''}`}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
        <button className="now-playing-play" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 4L20 12L6 20V4Z" />
            </svg>
          )}
        </button>
      </GlassTile>
    </span>
  );
}

export default function SiteFrame({ children }) {
  const pathname = usePathname();
  // The greeting loader is the home page's intro only; other pages open straight away.
  const [loading, setLoading] = useState(() => pathname === '/');
  const [loaderPhase, setLoaderPhase] = useState('greetings');
  const [greetingIndex, setGreetingIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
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

  // A visit that lands on a section link (lifestyleplusai.com/#contact) skips the intro loader.
  useEffect(() => {
    if (!window.location.hash) return;
    setLoading(false);
    document.body.classList.remove('is-loading');
  }, []);

  // Header is see-through at the very top and turns white once the page scrolls.
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > HEADER_SOLID_AFTER_PX);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [pathname]);

  useEffect(() => {
    finishRef.current = () => {
      setLoading(false);
      window.setTimeout(() => {
        document.body.classList.remove('is-loading');
        // Tells the hero the loader is gone so its notifications can play.
        window.dispatchEvent(new Event(INTRO_DONE_EVENT));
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

      <header className={`site-header-bar mac-style-nav ${scrolled ? 'is-scrolled' : ''}`}>
        <nav className="site-header-nav" aria-label="Primary">
          {/* Desktop Left */}
          <div className="site-header-nav-left nav-desktop-only">
            <Link href="/#projects" className="nav-desktop">projects</Link>
            <Link href="/about" className="nav-desktop">about</Link>
            <Link href="/#contact" className="nav-desktop">contact</Link>
          </div>

          {/* Center Brand */}
          <Link href="/" className="site-header-brand" aria-label="Lifestyle + AI">
            <Image
              src="/lifestyle-logo-black.svg"
              alt="Lifestyle + AI"
              width={160}
              height={42}
              className="site-header-brand-image"
            />
          </Link>

          {/* Desktop Right / System Tray */}
          <div className="site-header-nav-right nav-desktop-only">
            <div className="mac-status-tray">
              <span className="mac-icon has-popup">
                <WifiIcon />
                <GlassTile className="status-popup">
                  <WifiIcon />
                  <span className="status-popup-text">Lifestyle+AI</span>
                  <CheckIcon />
                </GlassTile>
              </span>
              <span className="mac-icon has-popup">
                <BluetoothIcon />
                <GlassTile className="status-popup">
                  <BluetoothIcon />
                  <span className="status-popup-text">Mustafa&apos;s airpods</span>
                  <CheckIcon />
                </GlassTile>
              </span>
              <NowPlayingWidget />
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
              style={{ padding: 0, border: 'none', background: 'none', color: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <ControlCenterToggleIcon open={menuOpen} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile dropdown navigation */}
      {menuOpen && (
        <div 
          style={{ position: 'fixed', inset: 0, zIndex: 150 }} 
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div
        className={`nav-dropdown ${menuOpen ? 'nav-dropdown-open' : ''}`}
        onClick={(e) => {
          // Tapping anywhere except a card (gaps, below the cards) closes the menu.
          if (!e.target.closest('.mcc-glass')) setMenuOpen(false);
        }}
      >
        <div className="mcc-container">
          <div className="mcc-header mcc-stagger">
            <LiveClockMobile />
            <BatteryIcon />
          </div>

          <div className="mcc-grid-top mcc-stagger">
            <div className="mcc-col-left">
              <GlassTile className="mcc-pill">
                <span className="mcc-pill-in dim"><WifiIcon /><span className="mcc-lbl">Lifestyle+ai</span></span>
              </GlassTile>
              <GlassTile className="mcc-pill">
                <span className="mcc-pill-in dim"><HeadphonesIcon /><span className="mcc-lbl">Mustafa&apos;s airpods</span></span>
              </GlassTile>
              <GlassTile className="mcc-pill">
                <span className="mcc-pill-in"><LocationIcon /><span className="mcc-lbl">Bangalore, India</span></span>
              </GlassTile>
            </div>
            <div className="mcc-col-right">
              <NowPlayingCard />
            </div>
          </div>

          <nav className="mcc-nav mcc-stagger" aria-label="Menu">
            <GlassTile as={Link} href="/" className="mcc-card" onClick={() => setMenuOpen(false)} aria-label="Lifestyle + AI home">
              <span className="mcc-card-lbl">
                <Image src="/lifestyle-logo-black.svg" alt="" width={120} height={34} style={{ objectFit: 'contain' }} />
              </span>
            </GlassTile>
            <GlassTile as={Link} href="/#projects" className="mcc-card" onClick={() => setMenuOpen(false)}>
              <span className="mcc-card-lbl">Projects</span>
            </GlassTile>
            <GlassTile as={Link} href="/about" className="mcc-card" onClick={() => setMenuOpen(false)}>
              <span className="mcc-card-lbl">About</span>
            </GlassTile>
            <GlassTile as={Link} href="/#contact" className="mcc-card" onClick={() => setMenuOpen(false)}>
              <span className="mcc-card-lbl">Contact Us</span>
            </GlassTile>
          </nav>
        </div>
      </div>

      <div className={`site-shell ${loading ? 'site-shell-loading' : ''}`}>
        {children}
      </div>


    </ReactLenis>
  );
}
