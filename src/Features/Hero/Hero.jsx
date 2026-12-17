import Container from "../../Components/Container/Container";
import Button from "../../Components/Button/Button";
import { hero } from "../../data/content";
import styles from "../Hero/Hero.module.css";
import img from "../../assets/images/brand.png";

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <Container className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 className={styles.title}>{hero.title}</h1>
          <p className={styles.text}>{hero.text}</p>
          <div className={styles.actions}>
            <Button href="#order">Place an order</Button>
            <Button href="#portfolio" variant="outline">
              See our work
            </Button>
          </div>
        </div>

        <div className={styles.visual} aria-hidden="true">
          <div className={styles.browser}>
            <img src={img} alt="" />
          </div>
        </div>
      </Container>
    </section>
  );
}
