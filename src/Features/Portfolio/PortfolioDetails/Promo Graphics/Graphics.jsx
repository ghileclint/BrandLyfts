import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Graphics.module.css";
import PortfolioHeader from "../../PortfolioHeader/PortfolioHeader";
import { services } from "../../../../data/content";

import Order from "../../../Order/Order";
import Contact from "../../../../Contact/Contact";
import Footer from "../../../Footer/Footer";

import img1 from "../../../../assets/graphics/01.png";
import img2 from "../../../../assets/graphics/02.png";
import img3 from "../../../../assets/graphics/03.png";
import img4 from "../../../../assets/graphics/04.png";
import img5 from "../../../../assets/graphics/05.png";
import img6 from "../../../../assets/graphics/06.png";

const allPackages = services.groups.flatMap((group) =>
  group.packages.map((p) => p.name),
);

function Graphics() {
  const [selectedService, setSelectedService] = useState(allPackages[0]);

  return (
    <>
      <PortfolioHeader />
      <section id="graphics" className={styles.graphics}>
        <h3 className={styles.title}>Promotional Graphics</h3>

        <div className={styles.graphicsContainer}>
          <div className={styles.graphic}>
            <img src={img1} alt="" />
          </div>
          <div className={styles.graphic}>
            <img src={img2} alt="" />
          </div>
          <div className={styles.graphic}>
            <img src={img3} alt="" />
          </div>
          <div className={styles.graphic}>
            <img src={img4} alt="" />
          </div>
          <div className={styles.graphic}>
            <img src={img5} alt="" />
          </div>
          <div className={styles.graphic}>
            <img src={img6} alt="" />
          </div>
        </div>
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

export default Graphics;
