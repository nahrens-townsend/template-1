import { useState, useEffect, useRef, Fragment } from "react";
import styles from "./Navbar.module.scss";
import Button from "@/components/ui/Button";

interface NavChild {
  label: string;
  href: string;
}

interface NavLink {
  label: string;
  href: string;
  children?: NavChild[];
}

const links: NavLink[] = [
  { label: "ABOUT", href: "/about" },
  {
    label: "SERVICES",
    href: "/services",
    children: [
      { label: "GARDEN DESIGN", href: "/services/garden-design" },
      { label: "HARDSCAPES", href: "/services/hardscapes" },
      { label: "TREE SERVICES", href: "/services/tree-services" },
    ],
  },
  { label: "GALLERY", href: "/gallery" },
  { label: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const toggleDropdown = (href: string) => {
    setOpenDropdown((prev) => (prev === href ? null : href));
  };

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

        {/* Desktop nav */}
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/" className={styles.brand}>
            <span className={styles.brandLeaf}>🌿</span>
            <span className={styles.brandName}>GreenScape</span>
          </a>
          {links.map(({ label, href, children }) =>
            children ? (
              <div key={href} className={styles.navItem}>
                <a href={href} className={styles.navLink}>
                  {label}
                </a>
                <div className={styles.dropdown} role="menu">
                  {children.map((child) => (
                    <a
                      key={child.href}
                      href={child.href}
                      className={styles.dropdownLink}
                      role="menuitem"
                    >
                      {child.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : (
              <a key={href} href={href} className={styles.navLink}>
                {label}
              </a>
            ),
          )}
          <Button as="a" variant="primary" size="sm" href="#contact">
            GET A QUOTE
          </Button>
        </nav>
      </div>

      {/* Mobile dropdown menu */}
      <div
        className={`${styles.mobileMenu}${isOpen ? ` ${styles.mobileMenuOpen}` : ""}`}
        aria-hidden={!isOpen}
      >
        {links.map(({ label, href, children }) => (
          <Fragment key={href}>
            <a
              href={children ? undefined : href}
              className={styles.mobileLink}
              onClick={(e) => {
                if (children) {
                  e.preventDefault();
                  toggleDropdown(href);
                } else {
                  setIsOpen(false);
                }
              }}
            >
              {label}
              {children && (
                <span
                  className={`${styles.mobileArrow}${openDropdown === href ? ` ${styles.mobileArrowOpen}` : ""}`}
                >
                  ▾
                </span>
              )}
            </a>
            {children && (
              <div
                className={`${styles.mobileSubLinks}${openDropdown === href ? ` ${styles.mobileSubLinksOpen}` : ""}`}
              >
                {children.map((child) => (
                  <a
                    key={child.href}
                    href={child.href}
                    className={styles.mobileSubLink}
                    onClick={() => setIsOpen(false)}
                  >
                    {child.label}
                  </a>
                ))}
              </div>
            )}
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
            GET A QUOTE
          </Button>
        </div>
      </div>
    </header>
  );
}
