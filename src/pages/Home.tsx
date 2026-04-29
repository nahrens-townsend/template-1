import styles from './Home.module.scss'
import Button from '@/components/ui/Button'

const services = [
  { icon: '🌱', title: 'Lawn Care',      desc: 'Weekly mowing, edging, fertilization, and weed control to keep your lawn lush year-round.' },
  { icon: '🌸', title: 'Garden Design',  desc: 'Custom planting plans tailored to your soil, climate, and aesthetic vision.' },
  { icon: '🌳', title: 'Tree Services',  desc: 'Pruning, shaping, and removal performed by certified arborists with full insurance.' },
  { icon: '💧', title: 'Irrigation',     desc: 'Smart drip and sprinkler systems that save water and automate your watering schedule.' },
  { icon: '🪨', title: 'Hardscaping',    desc: 'Patios, walkways, retaining walls, and fire pits built to last decades.' },
  { icon: '❄️', title: 'Snow Removal',   desc: 'Rapid-response residential and commercial snow plowing and salting.' },
]

const stats = [
  { number: '18+',  label: 'Years in business' },
  { number: '2 400', label: 'Happy clients'     },
  { number: '100%', label: 'Satisfaction rate'  },
  { number: '5★',   label: 'Average rating'     },
]

export default function Home() {
  return (
    <>
      {/* ── Hero ── */}
      <section className={styles.hero} id="home">
        <div className={styles.heroInner}>
          <span className={styles.heroEyebrow}>Professional Landscaping</span>
          <h1 className={styles.heroTitle}>
            Your Dream Yard,<br />Finally a Reality
          </h1>
          <p className={styles.heroSubtitle}>
            GreenScape delivers exceptional lawn care, garden design, and
            hardscaping across the greater metro area — backed by an
            18-year track record.
          </p>
          <div className={styles.heroCta}>
            <Button as="a" href="#contact" variant="accent" size="lg">
              Get a Free Quote
            </Button>
            <Button as="a" href="#services" variant="outline" size="lg">
              Our Services
            </Button>
          </div>
        </div>
      </section>

      {/* ── Services ── */}
      <section className={styles.services} id="services">
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>What We Do</span>
            <h2 className={styles.sectionTitle}>Full-Service Landscaping</h2>
            <p className={styles.sectionLead}>
              From routine maintenance to complete landscape transformations,
              we have the expertise and equipment to handle any project.
            </p>
          </div>

          <div className={styles.grid}>
            {services.map(({ icon, title, desc }) => (
              <article key={title} className={styles.card}>
                <div className={styles.cardIcon} aria-hidden>{icon}</div>
                <h3 className={styles.cardTitle}>{title}</h3>
                <p className={styles.cardDesc}>{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Us ── */}
      <section className={styles.whyUs} id="about">
        <div className={styles.section}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionEyebrow}>Why GreenScape</span>
            <h2 className={styles.sectionTitle}>Built on Results</h2>
            <p className={styles.sectionLead}>
              We show up on time, communicate clearly, and do the work right
              — the first time.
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
  )
}
