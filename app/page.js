import Image from 'next/image';
import CapabilityScroller from '../components/CapabilityScroller';
import HeroCtaBand from '../components/HeroCtaBand';
import ProjectScroller from '../components/ProjectScroller';
import { TextLoop } from '../components/TextLoop';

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
            <TextLoop
              className="text-loop-custom"
              interval={2.5}
              transition={{ duration: 0.6, ease: "easeOut" }}
              variants={{
                initial: { y: 20, opacity: 0, filter: "blur(4px)" },
                animate: { y: 0, opacity: 1, filter: "blur(0px)" },
                exit: { y: -20, opacity: 0, filter: "blur(4px)" },
              }}
            >
              <span>ideas</span>
              <span>concept</span>
              <span>model</span>
              <span>thoughts</span>
            </TextLoop>
            <span className="hero-line-break">into software</span>
          </h1>
          <HeroCtaBand />
        </div>
      </section>

      <ProjectScroller />

      <CapabilityScroller />

      <footer id="contact" className="story-footer-main">
        <span className="footer-line" aria-hidden="true"></span>
        <div className="footer-contact-block">
          <h2>Contact Us</h2>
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
