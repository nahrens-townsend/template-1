import styles from "./Home.module.scss";
import Button from "@/components/ui/Button";
import HeroSlider from "@/components/sections/HeroSlider";
import ContactSection from "@/components/sections/ContactSection";
import GallerySection from "@/components/sections/GallerySection";
import leavesCorner from "@/assets/images/leaves-corner-2.png";
import ReviewsSection from "@/components/sections/ReviewsSection";
import Leaf from "@/assets/icons/leaf-solid-full.svg?react";
import Tree from "@/assets/images/tree-solid-full.svg?react";
import Warehouse from "@/assets/images/warehouse-solid-full.svg?react";

const services = [
  {
    icon: <Leaf />,
    title: "Garden Design",
    desc: "Custom planting plans built for Winnipeg’s climate, soil, and seasonal extremes. We use hardy, locally suited plants that boost curb appeal, reduce maintenance, and ensure lasting results. Perfect for front yard updates or full landscape transformations across Winnipeg and surrounding areas.",
    link: "/services/garden-design",
  },
  {
    icon: <Warehouse />,
    title: "Hardscaping",
    desc: "Patios, walkways, retaining walls, and fire pits built for durability, function, and long-term appeal. We use quality materials and proven construction methods to ensure each feature withstands Winnipeg’s freeze-thaw cycles and heavy seasonal changes. From enhancing outdoor living spaces to improving structure and drainage, every build is designed to last for decades while elevating your property’s overall look and usability.",
    link: "/services/hardscapes",
  },
  {
    icon: <Tree />,
    title: "Tree Services",
    desc: "Pruning, shaping, and tree removal performed by certified, fully insured arborists to keep your landscape safe, healthy, and well-maintained. We handle everything from routine trimming to hazardous tree removal, with careful attention to your property and a thorough cleanup—serving Winnipeg and surrounding areas.",
    link: "/services/tree-services",
  },
];

const stats = [
  { number: "18+", label: "Years in business" },
  { number: "2 400", label: "Happy clients" },
  { number: "100%", label: "Satisfaction rate" },
  { number: "5★", label: "Average rating" },
];

export default function Home() {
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
            {services.map(({ icon, title, desc, link }) => (
              <article key={title} className={styles.card}>
                <div className={styles.cardIcon} aria-hidden>
                  {icon}
                </div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
                <Button
                  className={styles.cardButton}
                  as="a"
                  href={link}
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
      <GallerySection />

      <ReviewsSection />

      {/* ── Contact ── */}
      <ContactSection />
    </>
  );
}
