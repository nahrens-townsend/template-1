import styles from './Navbar.module.scss'
import Button from '@/components/ui/Button'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'About',    href: '#about'    },
  { label: 'Contact',  href: '#contact'  },
]

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        <a href="/" className={styles.brand}>
          <span className={styles.brandLeaf} aria-hidden>🌿</span>
          <span className={styles.brandName}>GreenScape</span>
        </a>

        <nav className={styles.nav} aria-label="Main navigation">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className={styles.navLink}>
              {label}
            </a>
          ))}
        </nav>

        <div className={styles.cta}>
          <Button as="a" href="#contact" variant="accent" size="sm">
            Free Quote
          </Button>
        </div>
      </div>
    </header>
  )
}
