'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import Script from 'next/script';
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

function LiquidGlassSurface({ as: Component = 'div', className, scale, chroma, blur = 3, children, ...props }) {
  const ref = useRef(null);
  
  useEffect(() => {
    if (typeof window !== 'undefined' && window.liquidGlass && ref.current) {
      const glass = window.liquidGlass(ref.current, { scale, chroma, blur });
      return () => glass.destroy();
    }
  }, [scale, chroma, blur]);

  return (
    <Component ref={ref} className={`glass ${className || ''}`} {...props}>
      {children}
    </Component>
  );
}

const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
);

const ControlCenterIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <mask id="mcc-cutout">
      <rect width="24" height="24" fill="white" />
      <circle cx="18.5" cy="18.5" r="2.5" fill="black" />
    </mask>
    <rect x="2" y="3" width="20" height="7" rx="3.5" stroke="currentColor" strokeWidth="2" />
    <circle cx="5.5" cy="6.5" r="2" fill="currentColor" />
    <rect x="1" y="14" width="22" height="9" rx="4.5" fill="currentColor" mask="url(#mcc-cutout)" />
  </svg>
);

const BatteryIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="2" y="7" width="17" height="10" rx="3" />
    <path d="M22 10V14" strokeLinecap="round" />
    <path d="M12.5 9L9.5 13.5H12.5L11.5 16L14.5 11.5H11.5L12.5 9Z" fill="currentColor" stroke="none" />
  </svg>
);

const VolumeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M11 5L6 9H2V15H6L11 19V5Z" />
    <path d="M15.54 8.46A5 5 0 0 1 15.54 15.54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M19.07 4.93A10 10 0 0 1 19.07 19.07" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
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
      <LiquidGlassSurface className="status-popup" scale={-60} blur={12} chroma={3}>
        <span className="status-popup-text">Bangalore, India</span>
        <CheckIcon />
      </LiquidGlassSurface>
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
      <LiquidGlassSurface className="now-playing-popup" scale={-60} blur={12} chroma={3}>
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
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="10" height="10" viewBox="0 0 24 24" fill="#fff" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 4L20 12L6 20V4Z" />
            </svg>
          )}
        </button>
      </LiquidGlassSurface>
    </span>
  );
}

function MobileMusicWidget() {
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
    <LiquidGlassSurface className="mcc-music-widget" onClick={togglePlay} scale={-140} chroma={8}>
      <div className="mcc-music-top">
        <Image src="/ninajirachi_cover.jpg" alt="Ice U Out" width={64} height={64} className="mcc-cover" />
        <VolumeIcon />
      </div>
      <div className="mcc-music-bottom">
        <div className="mcc-music-text">
          <div className="mcc-music-title">iPod Touch</div>
          <div className="mcc-music-artist">Ninajirachi</div>
        </div>
        <div className={`now-playing-wave ${isPlaying ? 'animated' : ''}`}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </LiquidGlassSurface>
  );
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
              src="/lifestyle-logo-black.svg"
              alt="Lifestyle + AI"
              width={160}
              height={42}
              className="site-header-brand-image"
            />
          </a>

          {/* Desktop Right / System Tray */}
          <div className="site-header-nav-right nav-desktop-only">
            <div className="mac-status-tray">
              <span className="mac-icon has-popup">
                <WifiIcon />
                <LiquidGlassSurface className="status-popup" scale={-60} blur={12} chroma={3}>
                  <WifiIcon />
                  <span className="status-popup-text">Lifestyle+AI</span>
                  <CheckIcon />
                </LiquidGlassSurface>
              </span>
              <span className="mac-icon has-popup">
                <BluetoothIcon />
                <LiquidGlassSurface className="status-popup" scale={-60} blur={12} chroma={3}>
                  <BluetoothIcon />
                  <span className="status-popup-text">Mustafa&apos;s airpods</span>
                  <CheckIcon />
                </LiquidGlassSurface>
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
              <ControlCenterIcon />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile dropdown navigation */}
      <Script src="/liquid-glass.js" strategy="beforeInteractive" />
      {menuOpen && (
        <div 
          style={{ position: 'fixed', inset: 0, zIndex: 150 }} 
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div
        className={`nav-dropdown ${menuOpen ? 'nav-dropdown-open' : ''}`}
        onClick={() => setMenuOpen(false)}
      >
        <div className="mcc-container" onClick={(e) => e.stopPropagation()}>
          <div className="mcc-header">
            <LiveClockMobile />
            <BatteryIcon />
          </div>
          
          <div className="mcc-grid-top">
            <div className="mcc-col-left">
              <LiquidGlassSurface className="mcc-pill" scale={-112} blur={3} chroma={6}>
                <WifiIcon /> <span>Lifestyle+ai</span>
              </LiquidGlassSurface>
              <LiquidGlassSurface className="mcc-pill" scale={-112} blur={3} chroma={6}>
                <HeadphonesIcon /> <span>Mustafa&apos;s airpods</span>
              </LiquidGlassSurface>
              <LiquidGlassSurface className="mcc-pill" scale={-112} blur={3} chroma={6}>
                <LocationIcon /> <span>Bangalore, India</span>
              </LiquidGlassSurface>
            </div>
            <div className="mcc-col-right">
              <MobileMusicWidget />
            </div>
          </div>

          <div className="mcc-grid-middle">
            <LiquidGlassSurface as="a" href="#about" className="mcc-btn" onClick={() => setMenuOpen(false)} scale={-112} blur={3} chroma={6}>
              <Image
                src="/Lifestyle logo light version (Email Header).png"
                alt="Lifestyle + AI"
                width={135}
                height={38}
                style={{ objectFit: 'contain' }}
              />
            </LiquidGlassSurface>
            <LiquidGlassSurface as="a" href="#projects" className="mcc-btn" onClick={() => setMenuOpen(false)} scale={-112} blur={3} chroma={6}>Projects</LiquidGlassSurface>
          </div>
          
          <div className="mcc-grid-bottom">
            <LiquidGlassSurface as="a" href="#contact" className="mcc-btn mcc-btn-full" onClick={() => setMenuOpen(false)} scale={-112} blur={3} chroma={6}>Contact Us</LiquidGlassSurface>
          </div>
        </div>
      </div>

      <div className={`site-shell ${loading ? 'site-shell-loading' : ''}`}>
        {children}
      </div>


    </ReactLenis>
  );
}
