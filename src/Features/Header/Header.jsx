import { useState } from "react";
import Button from "../../Components/Button/Button";
import Container from "../../Components/Container/Container";
import styles from "../Header/Header.module.css";
import img from "../../assets/images/logo.png";

import { FaHome } from "react-icons/fa";
import { FaAddressBook } from "react-icons/fa";
import { FaComputer } from "react-icons/fa6";
import { FaTools } from "react-icons/fa";
import { LuContactRound } from "react-icons/lu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Home", path: "#top", icon: FaHome },
    { label: "About", path: "#about", icon: FaAddressBook },
    { label: "Portfolio", path: "#portfolio", icon: FaComputer },
    { label: "Services", path: "#services", icon: FaTools },
    { label: "Contact", path: "#contact", icon: LuContactRound },
  ];

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <a href="#top" className={styles.logo} onClick={closeMenu}>
            <div className={styles.logoContainer}>
              <img src={img} alt="" />
            </div>
            Brand<span>Lyfts</span>
          </a>

          {/* Desktop navigation */}
          <nav className={styles.nav} aria-label="Main">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a key={link.path} href={link.path} className={styles.link}>
                  {Icon && <Icon className={styles.icon} />}
                  {link.label}
                </a>
              );
            })}
            <Button href="#order" className={styles.btn}>
              {" "}
              Place Order
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L8 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {menuOpen && (
        <nav id="mobile-menu" className={styles.mobileMenu} aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.path}
              href={link.path}
              className={styles.mobileLink}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <Button href="#order" block onClick={closeMenu}>
            Place order
          </Button>
        </nav>
      )}
    </header>
  );
}
