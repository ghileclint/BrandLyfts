import { useState } from "react";
import styles from "./EcommerceWebsite.module.css";
import PortfolioHeader from "../../PortfolioHeader/PortfolioHeader";
import { services } from "../../../../data/content";
import Order from "../../../Order/Order";
import Contact from "../../../../Contact/Contact";
import Footer from "../../../Footer/Footer";
import Container from "../../../../Components/Container/Container";

import img1 from "../../../../assets/images/ecommerce.png";
import Button from "../../../../Components/Button/Button";

const allPackages = services.groups.flatMap((group) =>
  group.packages.map((p) => p.name),
);

export default function EcommerceWebsite() {
  const [selectedService, setSelectedService] = useState(allPackages[0]);

  return (
    <>
      <PortfolioHeader />
      <section id="ecommercewebsite">
        <Container>
          <div className={styles.businessWebsite}>
            <div>
              <h3>
                Project Title: <span>An E-commerce Website</span>
              </h3>
              <h4>
                Project Overview:{" "}
                <span>
                  A sample E-commerce website that displays available products,
                  prices, discount, contact information and also sends customers
                  orders to your whatsapp for checkout
                </span>
              </h4>
            </div>

            <div className={styles.imgContainer}>
              <img src={img1} alt="" />
            </div>

            <a
              className={styles.linkBtn}
              href={"https://blends-website-mu.vercel.app/"}
              target="_blank"
            >
              Visit Live Website
            </a>
          </div>
        </Container>
      </section>
      <Order
        services={allPackages}
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />
      <Contact />
      <Footer />
    </>
  );
}
