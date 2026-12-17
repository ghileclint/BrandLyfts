import { useState } from "react";
import styles from "./AdVideo.module.css";
import PortfolioHeader from "../../PortfolioHeader/PortfolioHeader";
import { services } from "../../../../data/content";

import Order from "../../../Order/Order";
import Contact from "../../../../Contact/Contact";
import Footer from "../../../Footer/Footer";

import vd1 from "../../../../assets/videos/04.mp4";
import vd2 from "../../../../assets/videos/06.mp4";
import vd3 from "../../../../assets/videos/10.mp4";
import vd4 from "../../../../assets/videos/03.mp4";
import vd5 from "../../../../assets/videos/08.mp4";

const allPackages = services.groups.flatMap((group) =>
  group.packages.map((p) => p.name),
);

function AdVideo() {
  const [selectedService, setSelectedService] = useState(allPackages[0]);

  return (
    <>
      <PortfolioHeader />

      <section id="advideo" className={styles.advideo}>
        <h3 className={styles.title}>Ad Videos Samples</h3>

        <div className={styles.advideoContainer}>
          <div className={styles.video}>
            <video src={vd1} controls playsInline></video>
          </div>
          <div className={styles.video}>
            <video src={vd2} controls playsInline></video>
          </div>
          <div className={styles.video}>
            <video src={vd3} controls playsInline></video>
          </div>
          <div className={styles.video}>
            <video src={vd4} controls playsInline></video>
          </div>
          <div className={styles.video}>
            <video src={vd5} controls playsInline></video>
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

export default AdVideo;
