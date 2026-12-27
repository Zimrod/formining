"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { portfolioSlides } from "./definitions";
import { ArrowIcon } from "./icons";

export function HeroPortfolio() {
  const [activeSlide, setActiveSlide] = useState(0);
  useEffect(() => {
    const interval = window.setInterval(() => setActiveSlide((current) => (current + 1) % portfolioSlides.length), 6500);
    return () => window.clearInterval(interval);
  }, []);
  const slide = portfolioSlides[activeSlide];

  return (
    <section className="hero" id="about" aria-label={`${slide.industry} investment intelligence`}>
      <div className="hero-image-layer" aria-hidden="true"><Image key={slide.image} className="hero-image" src={slide.image} alt="" fill priority={activeSlide === 0} sizes="100vw" /></div>
      <div className="hero-overlay" />
      <div className="page-shell hero-content">
        <div className="hero-copy" key={slide.title}>
          <p className="eyebrow"><span />{slide.eyebrow}</p><h1>{slide.title}</h1><p className="hero-summary">{slide.copy}</p>
          <div className="hero-actions"><a className="button button-primary" href={`#${slide.industryId}-listings`}>Explore {slide.industry} projects <ArrowIcon /></a><a className="button button-ghost" href={`#${slide.industryId}-listings`}>View {slide.industry} examples</a></div>
        </div>
        <aside className="hero-index" aria-label="Portfolio showcase controls">
          <p>Portfolio view</p><div className="hero-index-row"><span className="hero-number">0{activeSlide + 1}</span><span className="hero-total">/ 0{portfolioSlides.length}</span></div><p className="hero-slide-label">{slide.label}</p>
          <div className="hero-controls"><button type="button" onClick={() => setActiveSlide((activeSlide - 1 + portfolioSlides.length) % portfolioSlides.length)} aria-label="Show previous portfolio image"><ArrowIcon direction="left" /></button><button type="button" onClick={() => setActiveSlide((activeSlide + 1) % portfolioSlides.length)} aria-label="Show next portfolio image"><ArrowIcon /></button></div>
        </aside>
      </div>
      <div className="hero-progress" aria-hidden="true"><span key={activeSlide} /></div>
    </section>
  );
}
