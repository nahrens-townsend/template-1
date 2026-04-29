import styles from "./Navbar.module.scss";
import Button from "@/components/ui/Button";

const links = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  return (
    <header className={styles.navbar}>
      <div className={`${styles.inner}`}>
        <nav className={styles.nav} aria-label="Main navigation">
          <a href="/">Logo</a>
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
    </header>
  );
}
