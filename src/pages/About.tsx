import styles from "./About.module.scss";
import Button from "@/components/ui/Button";
import PageHero from "@/components/sections/PageHero";
import ReviewsSection from "@/components/sections/ReviewsSection";
import ServicesSection from "@/components/sections/ServicesSection";
import CTA from "@/components/sections/CTA";

const team = [
  {
    name: "Jake Morrison",
    role: "Project Manager",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Sarah Chen",
    role: "Lead Landscaper",
    img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&q=80&fit=crop&crop=face",
  },
  {
    name: "Marcus Williams",
    role: "Certified Arborist",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&q=80&fit=crop&crop=face",
  },
];

export default function About() {
  return (
    <>
      <PageHero title="About Us" />

      {/* ── About ── */}
      <section className={styles.about}>
        <div className={styles.aboutInner}>
          <div className={styles.aboutImage}>
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=80&fit=crop"
              alt="Landscaping crew working on a lush garden transformation"
              loading="lazy"
            />
          </div>
          <div className={styles.aboutContent}>
            <h2 className={styles.aboutTitle}>Winnipeg's Landscaping Team</h2>
            <p className={styles.aboutDesc}>
              With over 18 years of experience serving Winnipeg and the
              surrounding areas, we've built our reputation on honest work,
              skilled crews, and results that stand the test of every season.
            </p>
            <p className={styles.aboutDesc}>
              From small yard refreshes to full outdoor transformations, our
              team brings the same level of care and craftsmanship to every
              project — big or small. We're proud to be a local business that
              knows this climate, these soils, and what it takes to build
              landscapes that last.
            </p>
            <div className={styles.aboutLinks}>
              <Button as="a" href="/contact" variant="primary" size="md">
                Get a Free Quote
              </Button>
              <Button as="a" href="/gallery" variant="outline" size="md">
                View Our Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Team ── */}
      <section className={styles.team}>
        <div className={styles.teamInner}>
          <h2 className={styles.teamHeading}>Our Team</h2>
          <div className={styles.teamGrid}>
            {team.map(({ name, role, img }) => (
              <div key={name} className={styles.teamMember}>
                <img
                  src={img}
                  alt={name}
                  className={styles.teamAvatar}
                  loading="lazy"
                />
                <p className={styles.teamRole}>{role}</p>
                <p className={styles.teamName}>{name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Built to Last ── */}
      <section className={styles.about}>
        <div className={styles.aboutInner}>
          <div className={styles.aboutContent}>
            <h2 className={styles.aboutTitle}>
              Built to Last Through Every Season
            </h2>
            <p className={styles.aboutDesc}>
              Winnipeg's climate is unforgiving — scorching summers, heavy
              snowfall, and freeze-thaw cycles that punish poor craftsmanship.
              Every project we take on is designed and built with that reality
              in mind, using materials and plant selections proven to thrive
              here.
            </p>
            <p className={styles.aboutDesc}>
              We back every job with a workmanship guarantee and stay accessible
              long after the final walkthrough. If something isn't right, we
              make it right — no runaround, no excuses. That's the standard we
              hold ourselves to.
            </p>
            <div className={styles.aboutLinks}>
              <Button as="a" href="/contact" variant="primary" size="md">
                Get a Free Quote
              </Button>
              <Button as="a" href="/gallery" variant="outline" size="md">
                View Our Work
              </Button>
            </div>
          </div>
          <div className={styles.aboutImage}>
            <img
              src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80&fit=crop"
              alt="Beautifully constructed stone patio and garden in a Winnipeg backyard"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <ServicesSection />

      {/* ── CTA ── */}
      <CTA />

      <ReviewsSection />
    </>
  );
}
