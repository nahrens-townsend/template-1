import styles from "./PageHero.module.scss";

interface PageHeroProps {
  title: string;
}

export default function PageHero({ title }: PageHeroProps) {
  return (
    <section className={styles.pageHero}>
      <div className={styles.pageHeroInner}>
        <h1 className={styles.pageHeroTitle}>{title}</h1>
      </div>
    </section>
  );
}
