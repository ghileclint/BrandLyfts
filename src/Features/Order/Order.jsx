import { useState } from "react";
import Container from "../../Components/Container/Container";
import Button from "../../Components/Button/Button";
import { order, services, siteConfig } from "../../data/content";
import styles from "./Order.module.css";

export default function Order({
  services: serviceOptions,
  selectedService,
  onServiceChange,
}) {
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");
  const [chosenAddons, setChosenAddons] = useState([]);

  const toggleAddon = (addonName) => {
    setChosenAddons((current) =>
      current.includes(addonName)
        ? current.filter((item) => item !== addonName)
        : [...current, addonName],
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const lines = [
      `Hello ${siteConfig.brandName}, I would like to place an order.`,
      `Name: ${name}`,
      `Service: ${selectedService}`,
      chosenAddons.length > 0 ? `Add-ons: ${chosenAddons.join(", ")}` : null,
      details ? `Project details: ${details}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="order" className={styles.order}>
      <Container className={styles.grid}>
        <div>
          <h3 className={styles.eyebrow}>{order.eyebrow}</h3>
          <h2 className={styles.title}>{order.title}</h2>
          <p className={styles.text}>{order.text}</p>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.field}>
            <label htmlFor="order-name">Full name</label>
            <input
              id="order-name"
              type="text"
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="order-service">Service</label>
            <select
              id="order-service"
              value={selectedService}
              onChange={(e) => onServiceChange(e.target.value)}
            >
              {serviceOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          <fieldset className={styles.addons}>
            <legend>Add-ons (optional)</legend>
            {services.addons.items.map((addon) => (
              <label key={addon.name} className={styles.check}>
                <input
                  type="checkbox"
                  checked={chosenAddons.includes(addon.name)}
                  onChange={() => toggleAddon(addon.name)}
                />
                <span>{addon.name}</span>
              </label>
            ))}
          </fieldset>

          <div className={styles.field}>
            <label htmlFor="order-details">Project details</label>
            <textarea
              id="order-details"
              rows="4"
              placeholder="Describe your business and what you want"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
            />
          </div>

          <Button type="submit" block>
            Continue to WhatsApp checkout
          </Button>
        </form>
      </Container>
    </section>
  );
}
