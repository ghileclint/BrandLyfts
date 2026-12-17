import Container from "../Components/Container/Container";
import { contact, siteConfig } from "../data/content";
import styles from "../Contact/Contact.module.css";

const channels = [
  {
    name: "WhatsApp",
    text: "Send us a chat",
    href: `https://wa.me/${siteConfig.whatsappNumber}`,
  },
  {
    name: "Facebook",
    text: "Message our page",
    href: siteConfig.facebookUrl,
  },
  {
    name: "Email",
    text: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
];

export default function Contact() {
  return (
    <section id="contact" className={styles.contact}>
      <h3 className={styles.eyebrow}>{contact.eyebrow}</h3>
      <p className={styles.title}>{contact.title}</p>
      <Container>
        <div className={styles.grid}>
          {channels.map((channel) => (
            <a
              key={channel.name}
              href={channel.href}
              className={styles.card}
              target={channel.name === "Email" ? undefined : "_blank"}
              rel="noopener noreferrer"
            >
              <h3 className={styles.name}>{channel.name}</h3>
              <p className={styles.text}>{channel.text}</p>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
