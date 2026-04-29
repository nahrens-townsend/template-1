import { useState, useEffect, useRef } from "react";
import styles from "./Home.module.scss";
import Button from "@/components/ui/Button";
import HeroSlider from "@/components/sections/HeroSlider";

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
    src: "https://images.unsplash.com/photo-1572527036397-17c58b07e7e8?w=900&q=80&fit=crop",
    alt: "Retaining wall with layered garden beds",
  },
  {
    src: "https://images.unsplash.com/photo-1574177702682-3b66d3a1eeef?w=900&q=80&fit=crop",
    alt: "Tree trimming and arborist services in action",
  },
  {
    src: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=80&fit=crop",
    alt: "Modern home exterior with professional landscaping",
  },
];

const services = [
  {
    icon: "🌸",
    title: "Garden Design",
    desc: "Custom planting plans built for Winnipeg’s climate, soil, and seasonal extremes. We use hardy, locally suited plants that boost curb appeal, reduce maintenance, and ensure lasting results. Perfect for front yard updates or full landscape transformations across Winnipeg and surrounding areas.",
  },
  {
    icon: "🪨",
    title: "Hardscaping",
    desc: "Patios, walkways, retaining walls, and fire pits built for durability, function, and long-term appeal. We use quality materials and proven construction methods to ensure each feature withstands Winnipeg’s freeze-thaw cycles and heavy seasonal changes. From enhancing outdoor living spaces to improving structure and drainage, every build is designed to last for decades while elevating your property’s overall look and usability.",
  },
  {
    icon: "🌳",
    title: "Tree Services",
    desc: "Pruning, shaping, and tree removal performed by certified, fully insured arborists to keep your landscape safe, healthy, and well-maintained. We handle everything from routine trimming to hazardous tree removal, with careful attention to your property and a thorough cleanup—serving Winnipeg and surrounding areas.",
  },
];

const stats = [
  { number: "18+", label: "Years in business" },
  { number: "2 400", label: "Happy clients" },
  { number: "100%", label: "Satisfaction rate" },
  { number: "5★", label: "Average rating" },
];

export default function Home() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isOpen = lightboxIndex !== null;

  // Focus close button on open, restore prior focus on close
  useEffect(() => {
    if (!isOpen) return;
    const saved = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();
    return () => {
      saved?.focus();
    };
  }, [isOpen]);

  // Keyboard: ESC / arrows / Tab-trap
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((i) =>
          i === null ? null : i === 0 ? galleryImages.length - 1 : i - 1
        );
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((i) =>
          i === null ? null : i === galleryImages.length - 1 ? 0 : i + 1
        );
      } else if (e.key === "Tab") {
        const focusable = lightboxRef.current?.querySelectorAll<HTMLElement>(
          "button, [href], [tabindex]:not([tabindex='-1'])"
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
      {/* ── Hero ── */}
      <HeroSlider id="home">
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Your Dream Yard Starts Here</h1>
        </div>
      </HeroSlider>

      {/* ── What We Do ── */}
      <section className={styles.whatWeDo}>
        <div className={styles.whatWeDoInner}>
          <div className={styles.whatWeDoContent}>
            <h2 className={styles.whatWeDoTitle}>
              Landscapes Designed to Last
            </h2>
            <p className={styles.whatWeDoDesc}>
              From lush garden designs to durable hardscapes, our crew brings
              craftsmanship and care to every square foot. Whether you need a
              seasonal tune-up or a full outdoor transformation, we've got you
              covered.
            </p>
            <p className={styles.whatWeDoDesc}>
              Proudly serving Winnipeg, we deliver landscaping services built
              for the local climate—from sod installation and grading to patios,
              walkways, and retaining walls. Our Winnipeg landscaping team
              focuses on quality work, efficient timelines, and results that
              enhance curb appeal and long-term value.
            </p>
            <div className={styles.whatWeDoLinks}>
              <Button as="a" href="/services" variant="primary" size="md">
                Explore Our Services
              </Button>
              <Button as="a" href="/gallery" variant="outline" size="md">
                View Our Work
              </Button>
            </div>
          </div>
          <div className={styles.whatWeDoImage}>
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&fit=crop"
              alt="Beautifully landscaped backyard with lush greenery and stone patio"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className={styles.services} id="services">
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Full-Service Landscaping</h2>
            <p className={styles.sectionLead}>
              From routine maintenance to complete landscape transformations, we
              have the expertise and equipment to handle any project.
            </p>
          </div>

          <div className={styles.grid}>
            {services.map(({ icon, title, desc }) => (
              <article key={title} className={styles.card}>
                <div className={styles.cardIcon} aria-hidden>
                  {icon}
                </div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
                <Button
                  className={styles.cardButton}
                  as="a"
                  href="/services"
                  variant="primary"
                  size="sm"
                >
                  Learn More
                </Button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className={styles.whyUs} id="about">
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Built on Results</h2>
            <p className={styles.sectionLead}>
              We show up on time, communicate clearly, and do the work right —
              the first time.
            </p>
          </div>

          <div className={styles.statsRow}>
            {stats.map(({ number, label }) => (
              <div key={label} className={styles.stat}>
                <p className={styles.statNumber}>{number}</p>
                <p className={styles.statLabel}>{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ── */}
      <section className={styles.gallery}>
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
      </section>

      {/* ── Lightbox ── */}
      {lightboxIndex !== null && (
        <div
          ref={lightboxRef}
          className={styles.lightboxBackdrop}
          onClick={() => setLightboxIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
        >
          <div
            className={styles.lightboxInner}
            onClick={(e) => e.stopPropagation()}
          >
            <img
              className={styles.lightboxImage}
              src={galleryImages[lightboxIndex].src.replace("w=900", "w=1600")}
              alt={galleryImages[lightboxIndex].alt}
            />
          </div>

          <button
            ref={closeButtonRef}
            className={styles.lightboxClose}
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image viewer"
          >
            ✕
          </button>

          <button
            className={styles.lightboxPrev}
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) =>
                i === null ? null : i === 0 ? galleryImages.length - 1 : i - 1
              );
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <button
            className={styles.lightboxNext}
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) =>
                i === null
                  ? null
                  : i === galleryImages.length - 1
                    ? 0
                    : i + 1
              );
            }}
            aria-label="Next image"
          >
            ›
          </button>

          <p className={styles.lightboxCounter}>
            {lightboxIndex + 1} / {galleryImages.length}
          </p>
        </div>
      )}

      {/* ── CTA Banner ── */}
      <section className={styles.ctaBanner} id="contact">
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready to Transform Your Yard?</h2>
          <p className={styles.ctaSubtitle}>
            Get a no-obligation quote in under 24 hours.
          </p>
          <Button as="a" href="tel:+15550001234" variant="accent" size="lg">
            📞 Call (555) 000-1234
          </Button>
        </div>
      </section>
    </>
  );
}
