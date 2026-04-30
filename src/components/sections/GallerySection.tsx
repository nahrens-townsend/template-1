import { useState, useEffect, useRef } from "react";
import styles from "./GallerySection.module.scss";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80&fit=crop",
    alt: "Lush garden with blooming flowers and manicured lawn",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&fit=crop",
    alt: "Stone patio with outdoor seating surrounded by greenery",
  },
  {
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=900&q=80&fit=crop",
    alt: "Perfectly manicured lawn with decorative garden border",
  },
  {
    src: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=900&q=80&fit=crop",
    alt: "Curved stone pathway winding through a garden",
  },
  {
    src: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=900&q=80&fit=crop",
    alt: "Backyard fire pit with surrounding landscape",
  },
  {
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=900&q=80&fit=crop",
    alt: "Expansive green landscape with mature trees",
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80&fit=crop",
    alt: "Lush garden with blooming flowers and manicured lawn",
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80&fit=crop",
    alt: "Lush garden with blooming flowers and manicured lawn",
  },
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80&fit=crop",
    alt: "Modern home exterior with professional landscaping",
  },
];

export default function GallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = lightboxIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    const saved = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => {
      saved?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : i === 0 ? galleryImages.length - 1 : i - 1,
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : i === galleryImages.length - 1 ? 0 : i + 1,
        );
      } else if (e.key === "Tab") {
        const focusable = lightboxRef.current?.querySelectorAll<HTMLElement>(
          "button, [href], [tabindex]:not([tabindex='-1'])",
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen]);

  return (
    <>
      <section className={styles.gallery} id="gallery">
        <div className={styles.galleryInner}>
          <div className={styles.galleryHeader}>
            <h2 className={styles.galleryTitle}>Our Work in Action</h2>
            <p className={styles.galleryDesc}>
              From garden transformations to hardscape installations — a look at
              projects we've completed across Winnipeg and surrounding areas.
            </p>
          </div>
          <div className={styles.galleryGrid}>
            {galleryImages.map((img, i) => (
              <button
                key={i}
                className={styles.galleryItem}
                onClick={() => setLightboxIndex(i)}
                aria-label={`View full size: ${img.alt}`}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <span className={styles.galleryOverlay} aria-hidden>
                  ⤢
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {isOpen && (
        <div
          className={styles.lightboxBackdrop}
          ref={lightboxRef}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <div className={styles.lightboxInner}>
            <img
              className={styles.lightboxImage}
              src={galleryImages[lightboxIndex!].src}
              alt={galleryImages[lightboxIndex!].alt}
            />
          </div>
          <button
            ref={closeButtonRef}
            className={styles.lightboxClose}
            onClick={() => setLightboxIndex(null)}
            aria-label="Close lightbox"
          >
            ✕
          </button>
          <button
            className={styles.lightboxPrev}
            onClick={() =>
              setLightboxIndex((i) =>
                i === null ? null : i === 0 ? galleryImages.length - 1 : i - 1,
              )
            }
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            className={styles.lightboxNext}
            onClick={() =>
              setLightboxIndex((i) =>
                i === null
                  ? null
                  : i === galleryImages.length - 1
                    ? 0
                    : i + 1,
              )
            }
            aria-label="Next image"
          >
            ›
          </button>
          <p className={styles.lightboxCounter} aria-live="polite">
            {lightboxIndex! + 1} / {galleryImages.length}
          </p>
        </div>
      )}
    </>
  );
}
