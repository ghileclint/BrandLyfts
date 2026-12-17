import styles from "./SectionHeading.module.css";

export default function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
}) {
  return (
    <div className={styles.wrap}>
      <p className={`${styles.eyebrow} ${light ? styles.light : ""}`}>
        {eyebrow}
      </p>
      <h2 className={styles.title}>{title}</h2>
      {text && <p className={styles.text}>{text}</p>}
    </div>
  );
}
