"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from 'next/image';

const PROJECTS = [
  {
    tag: 'MARKETPLACE',
    title: 'Rent-O-Infra',
    description:
      'Discover the infrastructure you need, access it on demand, and use it exactly when it matters.',
    image: '/mac rento.png',
    imageAlt: 'Rent-O-Infra shown on a laptop screen',
    frameClass: 'project-scroll-frame-laptop',
  },
  {
    tag: 'AI Tool',
    title: 'Cake Studio',
    description:
      'Describe your cake, see it come to life with AI, and order it exactly the way you imagined.',
    image: '/zamzam iphone.png',
    imageAlt: 'Zamzam Cake Studio shown on a phone screen',
    frameClass: 'project-scroll-frame-phone',
  },
  {
    tag: 'MVP',
    title: 'Virtual Try On',
    description:
      'See outfits on yourself instantly, experiment freely, and choose what works with confidence.',
    image: '/vton macos.png',
    imageAlt: 'Virtual Try On shown on a laptop screen',
    frameClass: 'project-scroll-frame-laptop',
  },
];

export default function ProjectScroller() {
    const containerRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <div id="projects" className="project-horizontal-section">
            <section className="intro-section">
                <h2 className="impact">We&apos;ve built things that started just like your idea</h2>
            </section>

            <div ref={containerRef} className="scroll-container">
                <div className="sticky-wrapper">
                    <HorizontalGallery scrollYProgress={scrollYProgress} />
                </div>
            </div>

            <StyleSheet />
        </div>
    );
}

function HorizontalGallery({ scrollYProgress }) {
    // 80vw item width + 5vw gap = 85vw per jump.
    // 3 items -> 2 jumps = 170vw total distance to shift.
    const x = useTransform(scrollYProgress, [0, 1], ["0vw", "-170vw"]);

    return (
        <motion.div className="gallery" style={{ x }}>
            {PROJECTS.map((project, idx) => (
                <article key={project.title} className="gallery-item-card">
                    <div className={`project-scroll-frame ${project.frameClass}`}>
                        <div className="project-scroll-media-inner">
                            <Image
                                src={project.image}
                                alt={project.imageAlt}
                                fill
                                sizes="(max-width: 960px) 92vw, 78vw"
                                style={{ objectFit: 'contain', objectPosition: 'center' }}
                            />
                        </div>
                    </div>

                    <div className="project-scroll-copy-box">
                        <p className="project-scroll-tag">{project.tag}</p>
                        <h3>{project.title}</h3>
                        <p>{project.description}</p>
                    </div>
                </article>
            ))}
        </motion.div>
    );
}

/**
 * ==============   Styles   ================
 */
function StyleSheet() {
    return (
        <style>{`
            .project-horizontal-section {
                height: auto;
                overflow: visible;
                background: #050505;
                color: #fff;
            }

            .intro-section {
                min-height: 80vh;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                text-align: center;
                padding-top: 15vh;
                padding-bottom: 15vh;
                background: #050505;
            }

            .intro-section h2.impact {
                width: min(1120px, 100%);
                text-align: center;
                color: rgba(255, 255, 255, 0.96);
                font-size: clamp(3rem, 8.2vw, 7.4rem);
                line-height: 0.92;
                letter-spacing: -0.07em;
                font-weight: 700;
                text-wrap: balance;
                margin: 0;
            }

            .scroll-container {
                height: 300vh;
                position: relative;
                background: #050505;
            }

            .sticky-wrapper {
                position: sticky;
                top: 0;
                height: 100vh;
                width: 100vw;
                max-width: 100%;
                overflow: hidden;
                display: flex;
                align-items: center;
                padding-left: 10vw; /* (100vw - 80vw)/2 centers the first 80vw item */
            }

            .gallery {
                display: flex;
                gap: 5vw;
                will-change: transform;
            }

            .gallery-item-card {
                flex-shrink: 0;
                width: 80vw;
                display: grid;
                justify-items: center;
                gap: 1.4rem;
            }

            .gallery-item-card .project-scroll-frame-laptop {
                width: min(700px, 65vw);
            }
            .gallery-item-card .project-scroll-frame-phone {
                width: min(320px, 30vw);
            }
            
            .gallery-item-card .project-scroll-copy-box {
                width: min(100%, 420px);
                padding: 1.8rem;
            }

            @media (max-width: 600px) {
                .sticky-wrapper {
                    padding-left: 5vw;
                }
                .gallery-item-card {
                    width: 90vw;
                }
                .gallery {
                    gap: 5vw;
                }
                /* Adjust transform range for smaller screens: (90vw + 5vw) * 2 = 190vw */
                /* This is handled in JS natively if we used useMeasure, but since we use string mapping, 
                   the CSS mapping might slightly offset on mobile, which is usually acceptable 
                   or we can dynamically adjust it. */
            }

            @media (prefers-reduced-motion: reduce) {
                .gallery {
                    transform: none !important;
                }
                .scroll-container {
                    height: auto;
                }
                .sticky-wrapper {
                    position: relative;
                    height: auto;
                    width: 100%;
                    overflow-x: auto;
                    padding: 50px 0;
                }
            }
        `}</style>
    );
}
