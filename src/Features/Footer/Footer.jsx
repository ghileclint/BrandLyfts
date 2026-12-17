import Container from "../../Components/Container/Container";
import { footer, siteConfig } from "../../data/content";
import styles from "./Footer.module.css";
import img from "../../assets/images/logo.png";

import { GoHomeFill } from "react-icons/go";
import { FaAddressBook, FaFacebook, FaWhatsapp } from "react-icons/fa";
import { VscVmCompact } from "react-icons/vsc";
import { FaTools } from "react-icons/fa";
import { LuContactRound } from "react-icons/lu";
import { MdEmail } from "react-icons/md";

const reachLinks = [
  {
    label: "WhatsApp",
    href: `https://wa.me/${siteConfig.whatsappNumber}`,
    icon: <FaWhatsapp />,
  },
  { label: "Facebook", href: siteConfig.facebookUrl, icon: <FaFacebook /> },
  // { label: "Instagram", href: siteConfig.instagramUrl },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: <MdEmail /> },
];

const navLinks = [
  { label: "Home", href: "#top", icon: <GoHomeFill /> },
  { label: "About", href: "#about", icon: <FaAddressBook /> },
  { label: "Portfolio", href: "#portfolio", icon: <VscVmCompact /> },
  { label: "Services", href: "#services", icon: <FaTools /> },
  { label: "Contact", href: "#contact", icon: <LuContactRound /> },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div>
            <div className={styles.logo}>
              <div className={styles.logoContainer}>
                <img src={img} alt="" />
              </div>
              Brand<span>Lyfts</span>
            </div>
            <p className={styles.about}>{footer.text}</p>
          </div>

          <nav aria-label="Footer pages">
            <p className={styles.heading}>Pages</p>
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={styles.link}>
                {link.icon}
                {link.label}
              </a>
            ))}
            <a href="#order" className={styles.linkBtn}>
              Place order
            </a>
          </nav>

          <nav aria-label="Reach us">
            <p className={styles.heading}>Reach us</p>
            {reachLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={styles.link}
                target="_blank"
              >
                {link.icon}
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className={styles.copy}>
          © {new Date().getFullYear()} {siteConfig.brandName}. All rights
          reserved.
        </p>
      </Container>
    </footer>
  );
}
