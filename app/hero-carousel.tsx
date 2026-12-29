"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export type HeroSlide = {
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  cta: string;
};

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = slides[active];

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const move = (direction: number) => {
    setActive((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <section
      className="showroom-hero"
      aria-label="Bộ sưu tập nổi bật"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="showroom-hero__ambient" />
      <div className="showroom-hero__copy" key={slide.title}>
        <p className="eyebrow"><span className="gold-line" />{slide.eyebrow}</p>
        <p className="showroom-hero__kicker">SUNLAND HOBBY · COLLECTOR SHOWROOM</p>
        <h1>{slide.title}<br /><em>{slide.accent}</em></h1>
        <p className="showroom-hero__description">{slide.description}</p>
        <div className="actions">
          <Link className="button" href={slide.href}>{slide.cta}<span className="arrow" aria-hidden="true" /></Link>
          <Link className="button outline" href="/products">Khám phá catalog</Link>
        </div>
        <div className="showroom-hero__meta">
          <span>01 — 0{slides.length}</span>
          <span>ROBOT · FIGURE · MODEL KIT</span>
        </div>
      </div>
      <div className="showroom-hero__visual" key={slide.image}>
        <div className="showroom-hero__image-frame">
          <Image src={slide.image} alt={slide.imageAlt} fill priority={active === 0} sizes="(max-width: 760px) 100vw, 58vw" />
        </div>
        <span className="showroom-hero__visual-label">FEATURED COLLECTION</span>
      </div>
      <div className="showroom-hero__controls">
        <div className="showroom-hero__dots" role="group" aria-label="Chọn slide">
          {slides.map((item, index) => (
            <button
              key={item.title}
              type="button"
              className={index === active ? "is-active" : ""}
              aria-label={`Chuyển đến slide ${index + 1}: ${item.title}`}
              aria-pressed={index === active}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <div className="showroom-hero__arrows">
          <button type="button" aria-label="Slide trước" onClick={() => move(-1)}>←</button>
          <button type="button" aria-label="Slide tiếp theo" onClick={() => move(1)}>→</button>
        </div>
      </div>
    </section>
  );
}
