import { useState } from "react";
import styles from "./PortfolioWebsite.module.css";
import PortfolioHeader from "../../PortfolioHeader/PortfolioHeader";
import { services } from "../../../../data/content";
import Order from "../../../Order/Order";
import Contact from "../../../../Contact/Contact";
import Footer from "../../../Footer/Footer";
import Container from "../../../../Components/Container/Container";

import img1 from "../../../../assets/images/portfolio.png";
import Button from "../../../../Components/Button/Button";

const allPackages = services.groups.flatMap((group) =>
  group.packages.map((p) => p.name),
);

export default function PortfolioWebsite() {
  const [selectedService, setSelectedService] = useState(allPackages[0]);

  return (
    <>
      <PortfolioHeader />
      <section id="businessWebsite">
        <Container>
          <div className={styles.businessWebsite}>
            <div>
              <h3>
                Project Title: <span>A Portfolio Website</span>
              </h3>
              <h4>
                Project Overview:{" "}
                <span>
                  A single page portfolio website for a Virtual Assistant,
                  showcasing skills provided, certifications, contact details
                  and project samples.
                </span>
              </h4>
            </div>

            <div className={styles.imgContainer}>
              <img src={img1} alt="" />
            </div>

            <a
              className={styles.linkBtn}
              href={"https://michael-clinton.vercel.app/"}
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
