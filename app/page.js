import Image from 'next/image';
import CapabilityScroller from '../components/CapabilityScroller';
import HeroCtaBand from '../components/HeroCtaBand';
import ProjectScroller from '../components/ProjectScroller';
import { TypingAnimation } from '../components/TypingAnimation';
import AnimatedContactTitle from '../components/AnimatedContactTitle';
import ClippedCircleButton from '../components/ClippedCircleButton';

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
              href="mailto:mohammedmustafajafer@gmail.com"
              className="screen-join-btn"
            >
              start a convo
            </ClippedCircleButton>
          </div>
        </div>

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

      <ProjectScroller />

      <div className="bg-white w-full relative z-10">
        <CapabilityScroller />

      <footer id="contact" className="w-full m-0 p-0 flex flex-col items-center bg-white">
        {/* Title Section (Above the image) */}
        <div className="w-full flex flex-col items-center justify-center pt-24 pb-16 px-6 text-center">
          <div className="footer-contact-block m-0" style={{ '--text': '#000000' }}>
            <AnimatedContactTitle />
          </div>
          <p className="text-black/80 mt-2 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed font-medium">
            Every product we’ve built started with a simple message.
          </p>
        </div>

        {/* Image Section */}
        <div className="w-full relative m-0 p-0 block leading-none" style={{ '--text': '#ffffff', '--muted': 'rgba(255,255,255,0.7)' }}>
          <Image 
            src="/footer.png" 
            alt="Footer Illustration" 
            width={1670} 
            height={653} 
            className="w-full h-auto object-cover block m-0 p-0 border-none outline-none align-bottom"
          />
          <div className="absolute inset-0 backdrop-blur-[4px] bg-black/30 z-10 pointer-events-none"></div>
          
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center">
            <div className="footer-contact-block max-w-2xl mx-auto flex flex-col items-center">
              <p className="text-[var(--text)] mb-6 text-lg leading-relaxed font-medium drop-shadow-md">
                If you have an idea, a problem, or even just curiosity—reach out.
                We’ll figure it out together.
              </p>
              <div className="footer-contact-list mt-2">
                <a href="tel:+917204094741" className="text-[var(--text)] hover:text-white/80 transition-colors drop-shadow-md">+91-7204094741</a>
                <a href="mailto:lpluslabs@gmail.com" className="text-[var(--text)] hover:text-white/80 transition-colors drop-shadow-md">lpluslabs@gmail.com</a>
                <span className="text-[var(--text)] drop-shadow-md">Bengaluru, India</span>
              </div>
            </div>
            <p className="absolute bottom-6 text-[var(--muted)] text-sm m-0 leading-none tracking-wide drop-shadow-md">
              © {new Date().getFullYear()} Lifestyle + AI
            </p>
          </div>
        </div>
      </footer>
      </div>
    </main>
  );
}
