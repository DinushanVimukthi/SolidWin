"use client";

import { useState } from "react";
import Image from "next/image";
import { Plus, Trash2, Save, RotateCcw, LayoutTemplate } from "lucide-react";
import {
  useSiteContent,
  type HeroSlideConfig,
} from "@/lib/cms/site-content-store";
import styles from "@/app/admin/admin.module.css";

interface HomeContentEditorPanelProps {
  onNotify: (msg: string) => void;
}

export function HomeContentEditorPanel({ onNotify }: HomeContentEditorPanelProps) {
  const { content, updateContent, resetContent } = useSiteContent();
  const [slides, setSlides] = useState<HeroSlideConfig[]>(content.heroSlides);

  const handleSlideChange = (
    idx: number,
    key: keyof HeroSlideConfig,
    value: string
  ) => {
    setSlides((prev) =>
      prev.map((s, i) => (i === idx ? { ...s, [key]: value } : s))
    );
  };

  const handleAddSlide = () => {
    const num = String(slides.length + 1).padStart(2, "0");
    setSlides((prev) => [
      ...prev,
      {
        id: num,
        eyebrow: `FEATURED PROJECT / ${num}`,
        title: "New Featured Highlight",
        subtitle: "Describe your project or division announcement.",
        ctaLabel: "Learn more",
        href: "/projects",
        image: "/images/hero-construction.jpg",
        alt: "Solidwin featured project",
      },
    ]);
  };

  const handleRemoveSlide = (idx: number) => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSave = () => {
    updateContent({
      ...content,
      heroSlides: slides,
    });
    onNotify("Home hero carousel slides saved and published!");
  };

  const handleReset = () => {
    resetContent();
    onNotify("Home content reset to defaults.");
  };

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <h3 className={styles.cardTitle} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <LayoutTemplate size={18} />
            <span>Home Hero Carousel Configuration</span>
          </h3>
          <p className={styles.cardSubtitle}>
            Manage the featured project slides, headlines, links, and photos displayed on the main corporate homepage.
          </p>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" onClick={handleAddSlide} className={styles.actionButton} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Plus size={14} />
            <span>Add Slide</span>
          </button>
          <button type="button" onClick={handleReset} className={styles.actionButton} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <RotateCcw size={14} />
            <span>Reset</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className={styles.actionButton}
            style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "#310e54", color: "#ffffff", borderColor: "#310e54" }}
          >
            <Save size={14} />
            <span>Save Slides</span>
          </button>
        </div>
      </div>

      <div className={styles.cardBody} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {slides.map((slide, idx) => (
          <div
            key={`${slide.id}-${idx}`}
            style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr",
              gap: 16,
              padding: 16,
              borderRadius: 10,
              border: "1px solid #e2e8f0",
              background: "#f8fafc",
            }}
          >
            <div style={{ position: "relative", height: 120, borderRadius: 8, overflow: "hidden", background: "#e2e8f0" }}>
              <Image
                src={slide.image || "/images/service-residential.jpg"}
                alt={slide.alt || slide.title}
                fill
                sizes="180px"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "#475569", display: "block", marginBottom: 4 }}>
                  Eyebrow
                </label>
                <input
                  type="text"
                  value={slide.eyebrow}
                  onChange={(e) => handleSlideChange(idx, "eyebrow", e.target.value)}
                  style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "#475569", display: "block", marginBottom: 4 }}>
                  Headline
                </label>
                <input
                  type="text"
                  value={slide.title}
                  onChange={(e) => handleSlideChange(idx, "title", e.target.value)}
                  style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "#475569", display: "block", marginBottom: 4 }}>
                  Subtitle
                </label>
                <input
                  type="text"
                  value={slide.subtitle}
                  onChange={(e) => handleSlideChange(idx, "subtitle", e.target.value)}
                  style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "#475569", display: "block", marginBottom: 4 }}>
                  Image URL
                </label>
                <input
                  type="text"
                  value={slide.image}
                  onChange={(e) => handleSlideChange(idx, "image", e.target.value)}
                  style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                />
              </div>
              <div>
                <label style={{ fontSize: 11.5, fontWeight: 600, color: "#475569", display: "block", marginBottom: 4 }}>
                  CTA Label
                </label>
                <input
                  type="text"
                  value={slide.ctaLabel}
                  onChange={(e) => handleSlideChange(idx, "ctaLabel", e.target.value)}
                  style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                />
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: 11.5, fontWeight: 600, color: "#475569", display: "block", marginBottom: 4 }}>
                    Target Link
                  </label>
                  <input
                    type="text"
                    value={slide.href}
                    onChange={(e) => handleSlideChange(idx, "href", e.target.value)}
                    style={{ width: "100%", padding: "7px 10px", borderRadius: 6, border: "1px solid #cbd5e1", fontSize: 13 }}
                  />
                </div>
                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveSlide(idx)}
                    title="Remove slide"
                    style={{
                      padding: "8px 10px",
                      borderRadius: 6,
                      border: "1px solid #fecaca",
                      background: "#fef2f2",
                      color: "#b91c1c",
                      cursor: "pointer",
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
