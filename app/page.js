import Image from 'next/image';
import CapabilityScroller from '../components/CapabilityScroller';
import AboutBrief from '../components/AboutBrief';
import HeroCtaBand from '../components/HeroCtaBand';
import ProjectScroller from '../components/ProjectScroller';
import TrustedBy from '../components/TrustedBy';
import { TypingAnimation } from '../components/TypingAnimation';
import ContactSection from '../components/ContactSection';
import ClippedCircleButton from '../components/ClippedCircleButton';
import HeroNotifications from '../components/HeroNotifications';

export default function HomePage() {
  return (
    <main className="story">
      <section id="about" className="story-hero reveal">
        <div className="story-media">
          <div className="story-media-aspect">
            <Image
              src="/internet1.png"
              alt="Vintage Macintosh Plus in a wildflower field"
              fill
              sizes="100vw"
              priority
              style={{ objectFit: 'cover' }}
            />
            <ClippedCircleButton
              href="#enquiry"
              className="screen-join-btn"
            >
              start a convo
            </ClippedCircleButton>
          </div>
        </div>

        <HeroNotifications />

        <div className="hero-content">

          <h1>
            Turn your <br />
            <TypingAnimation
              className="text-primary min-w-[9ch] text-left"
              typingSpeed={120}
              deletingSpeed={60}
              pauseDuration={2000}
              words={["ideas", "concept", "model", "thoughts"]}
            />
            <span className="hero-line-break">into software</span>
          </h1>
          <HeroCtaBand />
        </div>
      </section>

      <TrustedBy />

      <ProjectScroller />

      <div className="bg-white w-full relative z-10">
        <AboutBrief />
        <CapabilityScroller />

      <ContactSection />
      </div>
    </main>
  );
}
