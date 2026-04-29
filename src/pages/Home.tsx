import { useState, useEffect, useRef } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import styles from "./Home.module.scss";
import Button from "@/components/ui/Button";
import HeroSlider from "@/components/sections/HeroSlider";
import AngleLeft from "@/assets/icons/angle-left-solid-full.svg?react";
import AngleRight from "@/assets/icons/angle-right-solid-full.svg?react";
import leavesCorner from "@/assets/images/leaves-corner-2.png";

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

const reviews = [
  {
    title: "Transformed Our Backyard",
    body: "The team completely transformed our backyard into something we're proud to show off. Every detail was thought through — from the stone pathway to the garden beds. Absolutely stunning work.",
    name: "Sarah M.",
  },
  {
    title: "Professional and Reliable",
    body: "From the initial quote to the final cleanup, everything was handled professionally. They showed up on time every day and the results exceeded our expectations. Highly recommend.",
    name: "James R.",
  },
  {
    title: "Best Investment We've Made",
    body: "Our property value shot up after the landscaping overhaul. The retaining wall alone solved a drainage problem we'd had for years. Couldn't be happier with the outcome.",
    name: "Linda K.",
  },
  {
    title: "Attention to Detail",
    body: "I've hired other landscapers before but none matched this level of care and craftsmanship. They took the time to understand what I wanted and delivered it perfectly.",
    name: "David T.",
  },
  {
    title: "Stunning Year-Round Results",
    body: "They chose plants that look beautiful in every season. Even in late fall the yard still looks amazing. The crew was friendly, efficient, and left the site spotless each day.",
    name: "Michelle A.",
  },
];

const contactPromises = [
  "Free on-site consultation",
  "Detailed quote within 48 hours",
  "Satisfaction guaranteed",
];

export default function Home() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const lightboxRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: true }),
  ]);
  const [selectedReview, setSelectedReview] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedReview(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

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
      {/* ── Hero ── */}
      <HeroSlider id="home">
        <div className={styles.heroInner}>
          <h1 className={styles.heroTitle}>Your Dream Yard Starts Here</h1>
        </div>
      </HeroSlider>

      {/* ── What We Do ── */}
      <section className={styles.whatWeDo} id="whatwedo">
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
        <img
          src={leavesCorner}
          alt=""
          aria-hidden
          className={styles.servicesLeaves}
        />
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

      {/* ── Reviews ── */}
      <section className={styles.reviews}>
        <div className={styles.reviewsInner}>
          <div className={styles.reviewsHeader}>
            <h2 className={styles.reviewsTitle}>What Our Clients Say</h2>
          </div>
          <div className={styles.reviewsCarousel}>
            <button
              className={styles.reviewArrow}
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous review"
            >
              <AngleLeft />
            </button>
            <div className={styles.emblaViewport} ref={emblaRef}>
              <div className={styles.emblaContainer}>
                {reviews.map((review, i) => (
                  <div className={styles.emblaSlide} key={i}>
                    <div className={styles.reviewCard}>
                      <h3 className={styles.reviewCardTitle}>{review.title}</h3>
                      <p className={styles.reviewBody}>"{review.body}"</p>
                      <div className={styles.reviewStars} aria-hidden>
                        ★★★★★
                      </div>
                      <p className={styles.reviewName}>— {review.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button
              className={styles.reviewArrow}
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next review"
            >
              <AngleRight />
            </button>
          </div>
          <div className={styles.reviewDots} aria-hidden>
            {reviews.map((_, i) => (
              <button
                key={i}
                className={`${styles.reviewDot}${i === selectedReview ? ` ${styles.reviewDotActive}` : ""}`}
                onClick={() => emblaApi?.scrollTo(i)}
                aria-label={`Go to review ${i + 1}`}
              />
            ))}
          </div>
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
                i === null ? null : i === 0 ? galleryImages.length - 1 : i - 1,
              );
            }}
            aria-label="Previous image"
          >
            <AngleLeft fill="white" />
          </button>

          <button
            className={styles.lightboxNext}
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) =>
                i === null ? null : i === galleryImages.length - 1 ? 0 : i + 1,
              );
            }}
            aria-label="Next image"
          >
            <AngleRight fill="white" />
          </button>

          <p className={styles.lightboxCounter}>
            {lightboxIndex + 1} / {galleryImages.length}
          </p>
        </div>
      )}

      {/* ── Contact ── */}
      <section className={styles.contact} id="contact">
        <img
          src={leavesCorner}
          alt=""
          aria-hidden
          className={styles.contactLeaves}
        />
        <div className={styles.contactInner}>
          <div className={styles.contactLeft}>
            <h2 className={styles.contactTitle}>LET'S START YOUR PROJECT</h2>
            <p className={styles.contactText}>
              Fill out the form and we'll reach out within one business day to
              schedule your free on-site consultation.
            </p>
            <ul className={styles.contactPromises}>
              {contactPromises.map((promise) => (
                <li key={promise} className={styles.contactPromise}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle
                      cx="9"
                      cy="9"
                      r="8"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M5.5 9l2.5 2.5 4.5-5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {promise}
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.contactRight}>
            {contactSubmitted ? (
              <div className={styles.contactSuccess}>
                <p className={styles.contactSuccessTitle}>Message received!</p>
                <p>We'll be in touch within one business day.</p>
              </div>
            ) : (
              <form
                className={styles.contactForm}
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSubmitted(true);
                }}
                noValidate
              >
                <div className={styles.contactFormRow}>
                  <div className={styles.contactFormGroup}>
                    <label htmlFor="contact-name">Your Name *</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      placeholder="Jane Smith"
                      autoComplete="name"
                      required
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, name: e.target.value }))
                      }
                    />
                  </div>
                  <div className={styles.contactFormGroup}>
                    <label htmlFor="contact-phone">Phone Number</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      placeholder="(204) 000-0000"
                      autoComplete="tel"
                      value={contactForm.phone}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, phone: e.target.value }))
                      }
                    />
                  </div>
                </div>
                <div className={styles.contactFormGroup}>
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="jane@example.com"
                    autoComplete="email"
                    required
                    value={contactForm.email}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, email: e.target.value }))
                    }
                  />
                </div>
                <div className={styles.contactFormGroup}>
                  <label htmlFor="contact-message">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="What kind of work are you looking to have done? What's your timeline?"
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, message: e.target.value }))
                    }
                  />
                </div>
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className={styles.contactFormSubmit}
                >
                  Send Message
                </Button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
