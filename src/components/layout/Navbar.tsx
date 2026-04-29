import { useState, useEffect, useRef, Fragment } from "react";
import styles from "./Navbar.module.scss";
import Button from "@/components/ui/Button";

const links = [
  { label: "About", href: "#whatwedo" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty(
        "--navbar-height",
        `${el.offsetHeight}px`,
      );
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className={styles.navbar}>
      <div className={styles.inner}>
        {/* Mobile: brand + hamburger button */}
        <div className={styles.mobileBar}>
          <a href="/" className={styles.brand}>
            <span className={styles.brandLeaf}>🌿</span>
            <span className={styles.brandName}>GreenScape</span>
          </a>
          <button
            className={`${styles.hamburger}${isOpen ? ` ${styles.hamburgerOpen}` : ""}`}
            onClick={() => setIsOpen((o) => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* Desktop nav — unchanged */}
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/" className={styles.brand}>
            <span className={styles.brandLeaf}>🌿</span>
            <span className={styles.brandName}>GreenScape</span>
          </a>
          {links.map(({ label, href }) => (
            <a key={href} href={href} className={styles.navLink}>
              {label}
            </a>
          ))}
          <Button as="a" variant="primary" size="sm" href="#contact">
            Get a Quote
          </Button>
        </nav>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`${styles.mobileMenu}${isOpen ? ` ${styles.mobileMenuOpen}` : ""}`}
        aria-hidden={!isOpen}
      >
        {links.map(({ label, href }) => (
          <Fragment key={href}>
            <a
              href={href}
              className={styles.mobileLink}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </a>
            <hr className={styles.mobileDivider} />
          </Fragment>
        ))}
        <div className={styles.mobileCta}>
          <Button
            as="a"
            variant="primary"
            size="sm"
            href="#contact"
            onClick={() => setIsOpen(false)}
          >
            Get a Quote
          </Button>
        </div>
      </div>
    </header>
  );
}
