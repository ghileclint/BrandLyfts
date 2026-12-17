import { useState } from "react";
import { Link } from "react-router-dom";
import Button from "../../../Components/Button/Button";
import Container from "../../../Components/Container/Container";
import img from "../../../assets/images/logo.png";

import styles from "./PortfolioHeader.module.css";

import { FaHome } from "react-icons/fa";
import { LuContactRound } from "react-icons/lu";

export default function PortfolioHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const navLinks = [
    { label: "Home", path: "#top", icon: FaHome },
    { label: "Contact", path: "#contact", icon: LuContactRound },
  ];

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.bar}>
          <Link to="/#portfolio" className={styles.logo} onClick={closeMenu}>
            ←
            <div className={styles.logoContainer}>
              <img src={img} alt="brand logo" />
            </div>
            Brand<span>Lyfts</span>
          </Link>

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
              clasName={styles.mobileLink}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <Button href="#order" block onClick={menuOpen}>
            Place order
          </Button>
        </nav>
      )}
    </header>
  );
}
