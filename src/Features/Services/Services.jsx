import Container from "../../Components/Container/Container";
import Button from "../../Components/Button/Button";
import { services } from "../../data/content.js";
import styles from "./Service.module.css";

function PackageCard({ pkg, tag, onSelect }) {
  return (
    <article
      className={`${styles.card} ${pkg.featured ? styles.featured : ""}`}
    >
      {pkg.featured ? (
        <span className={styles.badge}>Most popular</span>
      ) : (
        <span className={styles.tag}>{tag}</span>
      )}
      <h4 className={styles.name}>{pkg.name}</h4>
      <div>
        <p className={styles.price}>{pkg.price}</p>
      </div>
      <p className={styles.covered}>What’s covered</p>
      <ul className={styles.list}>
        {pkg.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      {/* Selecting a package pre-fills the order form, then jumps to it. */}
      <Button
        href="#order"
        block
        className={styles.cta}
        onClick={() => onSelect(pkg.name)}
      >
        Choose this package
      </Button>
    </article>
  );
}

export default function Services({ onSelectPackage }) {
  const { addons } = services;

  return (
    <section id="services" className={styles.services}>
      <h3 className={styles.eyebrow}>{services.eyebrow}</h3>
      <h3 className={styles.title}>{services.title}</h3>
      <p className={styles.text}>{services.text}</p>
      <Container>
        <div className={styles.divider}></div>
        {services.groups.map((group) => (
          <div key={group.title} className={styles.group}>
            <h3 className={styles.groupTitle}>{group.title}</h3>
            <p className={styles.groupText}>{group.text}</p>
            <p className={styles.groupText}>{group.info}</p>

            <div className={styles.packages}>
              {group.packages.map((pkg) => (
                <PackageCard
                  key={pkg.name}
                  pkg={pkg}
                  tag={group.tag}
                  onSelect={onSelectPackage}
                />
              ))}
            </div>
          </div>
        ))}

        <div>
          <h3 className={styles.groupTitle}>{addons.title}</h3>
          <p className={styles.groupText}>{addons.text}</p>
          <div className={styles.addons}>
            {addons.items.map((item) => (
              <div key={item.name} className={styles.addon}>
                <div>
                  <h4 className={styles.addonName}>{item.name}</h4>
                  <p className={styles.addonText}>{item.description}</p>
                </div>
                <span className={styles.addonPrice}>{item.price}</span>
              </div>
            ))}
          </div>
          <Button href="#order" className={styles.addonsCta}>
            Add to my order
          </Button>
        </div>
      </Container>{" "}
    </section>
  );
}
