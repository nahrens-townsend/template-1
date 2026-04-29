import { useEffect, useRef, useState } from "react";
import styles from "./HeroSlider.module.scss";

const SLIDES = [
  {
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&q=80&auto=format&fit=crop",
    alt: "Lush green garden with manicured hedges",
  },
  {
    url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&h=1080&q=80&auto=format&fit=crop",
    alt: "Sunlit garden path through morning mist",
  },
  {
    url: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&h=1080&q=80&auto=format&fit=crop",
    alt: "Rolling green landscape at golden hour",
  },
  {
    url: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&q=80&auto=format&fit=crop",
    alt: "Colourful flower garden in full bloom",
  },
  {
    url: "https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?w=1920&h=1080&q=80&auto=format&fit=crop",
    alt: "Peaceful garden walkway lined with greenery",
  },
];

const DISPLAY_MS = 5000;

type Props = {
  children: React.ReactNode;
  id?: string;
};

export default function HeroSlider({ children, id }: Props) {
  const [current, setCurrent] = useState(0);
  // Detect reduced-motion once on mount; pause autoplay if true
  const prefersReducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (prefersReducedMotion.current) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, DISPLAY_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className={styles.hero} id={id}>
      {/* Background image layers — purely decorative */}
      <div className={styles.slides} aria-hidden="true">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.url}
            className={`${styles.slide}${i === current ? ` ${styles.slideActive}` : ""}`}
            style={{ backgroundImage: `url('${slide.url}')` }}
          />
        ))}
      </div>

      {/* Dark scrim for text legibility */}
      <div className={styles.overlay} aria-hidden="true" />

      {/* Static page content */}
      <div className={styles.content}>{children}</div>
    </section>
  );
}
