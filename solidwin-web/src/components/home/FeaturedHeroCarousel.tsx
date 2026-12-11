"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useSiteContent } from "@/lib/cms/site-content-store";
import styles from "./FeaturedHeroCarousel.module.css";

export function FeaturedHeroCarousel() {
  const { content } = useSiteContent();
  const slides = content.heroSlides;
  const [index, setIndex] = useState(0);
  const safeIndex = index < slides.length ? index : 0;
  const current = slides[safeIndex];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  if (!current) return null;

  return (
    <section className={styles.heroSection} aria-label="Featured projects">
      <div className={styles.heroGrid}>
        <div className={styles.leftPanel}>
          <div className={styles.content}>
            <span className={styles.eyebrow}>{current.eyebrow}</span>
            <h1 className={styles.title}>{current.title}</h1>
            <p className={styles.subtitle}>{current.subtitle}</p>
            <div className={styles.ctaWrap}>
              <Button href={current.href} withArrow>
                {current.ctaLabel}
              </Button>
            </div>
          </div>

          <div className={styles.sliderControls}>
            <div className={styles.counterGroup}>
              <span>
                {String(safeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
              <div className={styles.progressBars} role="tablist" aria-label="Slide selector">
                {slides.map((s, idx) => (
                  <button
                    key={s.id || idx}
                    type="button"
                    role="tab"
                    aria-selected={idx === safeIndex}
                    aria-label={`Slide ${idx + 1}`}
                    onClick={() => setIndex(idx)}
                    className={`${styles.progressSegment} ${
                      idx === safeIndex ? styles.progressSegmentActive : ""
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className={styles.arrowBtns}>
              <button
                type="button"
                onClick={prev}
                className={styles.arrowBtn}
                aria-label="Previous slide"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={next}
                className={styles.arrowBtn}
                aria-label="Next slide"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className={styles.rightPanel}>
          <Image
            key={current.image}
            src={current.image || "/images/service-residential.jpg"}
            alt={current.alt || current.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className={styles.heroImage}
          />
        </div>
      </div>
    </section>
  );
}
