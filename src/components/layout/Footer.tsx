import styles from "./Footer.module.scss";

const services = ["Garden Design", "Hardscaping", "Tree Services"];
const company = ["Services", "About", "Gallery", "Contact"];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div>
          <p className={styles.brand}>
            <span aria-hidden>🌿</span> GreenScape
          </p>
          <p className={styles.tagline}>
            Transforming outdoor spaces into living works of art since 2005.
          </p>
        </div>

        <div>
          <p className={styles.colTitle}>Services</p>
          <ul className={styles.linkList}>
            {services.map((s) => (
              <li key={s}>
                <a href="#services" className={styles.link}>
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className={styles.colTitle}>Company</p>
          <ul className={styles.linkList}>
            {company.map((c) => (
              <li key={c}>
                <a href={`#${c.toLowerCase()}`} className={styles.link}>
                  {c}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p className={styles.copy}>
            &copy; {year} GreenScape Landscaping. All rights reserved.
          </p>
          <p className={styles.copy}>Licensed &amp; Insured</p>
        </div>
      </div>
    </footer>
  );
}
