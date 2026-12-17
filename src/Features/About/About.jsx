import Container from "../../Components/Container/Container";
import { about } from "../../data/content";
import styles from "../About/About.module.css";

export default function About() {
  return (
    <section id="about" className={styles.about}>
      <Container>
        <p className={styles.eyebrow}>{about.eyebrow}</p>
        <div>
          <p className={styles.text}>{about.text}</p>
          <p style={{ "font-style": "italic", "margin-bottom": "10px" }}>
            We help you:
          </p>
          <div className={styles.points}>
            {about.points.map((point) => (
              <div key={point.title} className={styles.point}>
                <h3 className={styles.pointTitle}>{point.title}</h3>
                <p className={styles.pointText}>{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
