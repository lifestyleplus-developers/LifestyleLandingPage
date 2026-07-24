import Image from 'next/image';
import CapabilityScroller from '../components/CapabilityScroller';
import HeroCtaBand from '../components/HeroCtaBand';
import MemberSection from '../components/MemberSection';
import ProjectScroller from '../components/ProjectScroller';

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
            <a
              href="mailto:mohammedmustafajafer@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="screen-join-btn"
            >
              start a convo
            </a>
          </div>
        </div>

        <div className="hero-content">

          <h1>
            Turn your{" "}
            <span className="word-flip" aria-label="ideas">
              <span className="word-flip-track" aria-hidden="true">
                <span>ideas</span>
                <span>concept</span>
                <span>model</span>
                <span>thoughts</span>
                <span>ideas</span>
              </span>
            </span>
            <span className="hero-line-break">into software</span>
          </h1>
          <HeroCtaBand />
        </div>
      </section>

      <ProjectScroller />

      <CapabilityScroller />

      <MemberSection />

      <footer id="contact" className="story-footer-main">
        <span className="footer-line" aria-hidden="true"></span>
        <div className="footer-contact-block">
        
          <p>
            Every product we’ve built started with a simple message.
            </p><p>If you have an idea, a problem, or even just curiosity—reach out.
            We’ll figure it out together.
          </p>
          <div className="footer-contact-list">
            <a href="tel:+917204094741">+91-7204094741</a>
            <a href="mailto:lpluslabs@gmail.com">lpluslabs@gmail.com</a>
            <span>Bengaluru, India</span>
          </div>
        </div>
        <span className="footer-divider" aria-hidden="true"></span>
        <p>© {new Date().getFullYear()} Lifestyle + AI</p>
      </footer>
    </main>
  );
}
