import { Link } from "react-router-dom";

import Container from "../../Components/Container/Container.jsx";
import { portfolio } from "../../data/content.js";
import styles from "../Portfolio/Portfolio.module.css";

export default function Portfolio() {
  return (
    <section id="portfolio" className={styles.portfolio}>
      <h3 className={styles.eyebrow}>{portfolio.eyebrow}</h3>
      <p className={styles.title}>{portfolio.title}</p>
      <Container>
        <div className={styles.grid}>
          {portfolio.items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={styles.card}
              rel="noopener noreferrer"
            >
              {item.video ? (
                <video src={item.video} controls className={styles.video} />
              ) : item.image ? (
                <img
                  className={styles.image}
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />
              ) : (
                <div
                  className={`${styles.placeholder} ${styles[item.variant]}`}
                  aria-hidden="true"
                >
                  <span />
                </div>
              )}
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.caption}>{item.caption}</p>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
