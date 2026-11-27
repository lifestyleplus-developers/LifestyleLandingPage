"use client";

import { useRef, useState } from "react";
import Image from "next/image";

/**
 * Phone-only project browser: one swipeable card per project, snapping into
 * place, with the next card peeking in from the right and dots that follow
 * the swipe. Desktop keeps the sticky image + list in ProjectScroller.
 */
export default function MobileProjectCarousel({ projects }) {
  const trackRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const cardStep = () => {
    const track = trackRef.current;
    const firstCard = track?.firstElementChild;
    if (!track || !firstCard) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  };

  const handleScroll = () => {
    const step = cardStep();
    if (!step) return;
    const index = Math.round(trackRef.current.scrollLeft / step);
    const clamped = Math.min(Math.max(index, 0), projects.length - 1);
    if (clamped !== activeIndex) setActiveIndex(clamped);
  };

  const goTo = (index) => {
    trackRef.current?.scrollTo({ left: index * cardStep(), behavior: "smooth" });
  };

  return (
    <div className="md:hidden" role="region" aria-roledescription="carousel" aria-label="Projects">
      <ul
        ref={trackRef}
        onScroll={handleScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((project, index) => (
          <li
            key={project.id}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${projects.length}: ${project.name}`}
            className="w-[85%] flex-none snap-start rounded-3xl border border-white/10 bg-white/[0.03] p-5"
          >
            <div className="relative aspect-square w-full">
              <Image
                src={project.image}
                alt={project.name}
                fill
                sizes="85vw"
                className="object-contain"
              />
            </div>
            <h3 className="mt-5 text-2xl font-medium tracking-tight text-white">{project.name}</h3>
            <p className="mt-2 text-[0.7rem] font-medium uppercase tracking-[0.14em] text-white/55">
              {project.tags.join(" · ")}
            </p>
            <p className="mt-4 text-[1.02rem] leading-relaxed text-white/60">{project.description}</p>
          </li>
        ))}
        <li className="flex-none snap-end self-center pr-2 text-lg italic text-white/40">and more.</li>
      </ul>

      <div className="mt-6 flex justify-center gap-2">
        {projects.map((project, index) => (
          <button
            key={project.id}
            type="button"
            onClick={() => goTo(index)}
            aria-label={`Show ${project.name}`}
            aria-current={index === activeIndex}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === activeIndex ? "w-6 bg-white" : "w-2 bg-white/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
