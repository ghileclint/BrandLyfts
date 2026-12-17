import { useState } from "react";
import styles from "./BusinessWebsite.module.css";
import PortfolioHeader from "../../PortfolioHeader/PortfolioHeader";
import { services } from "../../../../data/content";
import Order from "../../../Order/Order";
import Contact from "../../../../Contact/Contact";
import Footer from "../../../Footer/Footer";
import Container from "../../../../Components/Container/Container";

import img1 from "../../../../assets/images/services01.png";
import Button from "../../../../Components/Button/Button";

const allPackages = services.groups.flatMap((group) =>
  group.packages.map((p) => p.name),
);

export default function BusinessWebstie() {
  const [selectedService, setSelectedService] = useState(allPackages[0]);

  return (
    <>
      <PortfolioHeader />
      <section id="businessWebsite">
        <Container>
          <div className={styles.businessWebsite}>
            <div>
              <h3>
                Project Title: <span>A Service Business Website</span>
              </h3>
              <h4>
                Project Overview:{" "}
                <span>
                  A single page website designed for Blends Management
                  Consultancy Limited, a business consultancy and business
                  registration agency.
                </span>
              </h4>
            </div>

            <div className={styles.imgContainer}>
              <img src={img1} alt="" />
            </div>

            <a className={styles.linkBtn} href={"https://blends-website-mu.vercel.app/"} target="_blank">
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
