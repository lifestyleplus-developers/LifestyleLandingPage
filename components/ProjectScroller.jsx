"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import MobileProjectCarousel from "./MobileProjectCarousel";
import ClippedCircleButton from "./ClippedCircleButton";
import { projects } from "./projects-data";


export default function ProjectScroller() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const active = projects.find((p) => p.id === activeId);

  const textRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ["start 85%", "center 40%"]
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  return (
    <div id="projects" className="w-full relative z-10 pt-20 pb-32 font-[family-name:var(--font-helvetica-neue)] bg-[#000]">
      <section ref={textRef} className="flex flex-col items-center justify-center text-center mb-24 mt-12 px-4 relative z-20">
        <motion.h2
          style={{ opacity, scale }}
          className="text-[clamp(3rem,6vw,5rem)] font-normal leading-[0.94] tracking-[-0.05em] text-white max-w-[920px] text-balance m-0"
        >
          We've built things that started just like your idea
        </motion.h2>
      </section>

      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <MobileProjectCarousel projects={projects} />

        <div className="hidden md:grid md:grid-cols-2 gap-12 items-start">
          {/* Left / Top: Image display */}
          <div className="relative aspect-[4/3] w-full overflow-hidden shadow-2xl bg-transparent md:sticky md:top-28 md:self-start">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: "blur(4px)" }}
                transition={{ duration: 0.35, ease: "easeInOut" }}
                className="absolute inset-0"
              >
                <Image 
                  src={active.image} 
                  alt={active.name} 
                  fill 
                  className="object-contain" 
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right / Bottom: Accordion List */}
          <div className="flex flex-col">
            {projects.map((project) => (
              <div
                key={project.id}
                className="border-b border-white/10 py-6"
                onMouseEnter={() => setActiveId(project.id)}
              >
                <button
                  onClick={() => setActiveId(project.id)}
                  className="flex w-full items-center justify-between text-left text-3xl md:text-4xl font-medium tracking-tight transition-colors duration-300 group"
                  style={{
                    color: activeId === project.id ? "rgba(255, 255, 255, 1)" : "rgba(255, 255, 255, 0.4)"
                  }}
                >
                  {project.name}
                  <motion.div
                    animate={{ rotate: activeId === project.id ? 180 : 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="ml-4 flex-shrink-0"
                  >
                    <ChevronDown className="h-8 w-8 opacity-50 group-hover:opacity-100 transition-opacity" />
                  </motion.div>
                </button>
                <p
                  className="mt-2 text-[0.7rem] font-medium lowercase tracking-[0.14em] transition-colors duration-300"
                  style={{ color: activeId === project.id ? "rgba(255, 255, 255, 0.55)" : "rgba(255, 255, 255, 0.3)" }}
                >
                  {project.tags.join(" · ")}
                </p>
                <AnimatePresence>
                  {activeId === project.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="text-[1.05rem] md:text-[1.15rem] text-white/60 mt-4 max-w-[42ch] leading-relaxed">
                        {project.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <p className="pt-6 text-lg italic text-white/40">and more.</p>
          </div>
        </div>

        {/* Closing prompt: the moment someone has seen the work is when they're most likely to enquire. */}
        <div className="projects-end">
          <p className="projects-end-line">like what you see?</p>
          <ClippedCircleButton href="#enquiry" className="projects-end-btn">
            start a convo
          </ClippedCircleButton>
        </div>
      </div>
    </div>
  );
}
