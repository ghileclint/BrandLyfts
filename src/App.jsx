import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./Features/About/About";
import Header from "./Features/Header/Header";
import Hero from "./Features/Hero/Hero";
import Portfolio from "./Features/Portfolio/Portfolio";
import Services from "./Features/Services/Services";
import Order from "./Features/Order/Order";
import { services } from "./data/content";
import Contact from "./Contact/Contact";
import Footer from "./Features/Footer/Footer";

import Graphics from "./Features/Portfolio/PortfolioDetails/Promo Graphics/Graphics";
import AdVideo from "./Features/Portfolio/PortfolioDetails/Promo Ad/AdVideo";
import BusinessWebstie from "./Features/Portfolio/PortfolioDetails/Business/BusinessWebsite";
import PortfolioWebsite from "./Features/Portfolio/PortfolioDetails/PortfolioWebsite/PortfolioWebsite";
import EcommerceWebsite from "./Features/Portfolio/PortfolioDetails/Ecommerce/EcommerceWebsite";

const allPackages = services.groups.flatMap((group) =>
  group.packages.map((p) => p.name),
);

function App() {
  const [selectedService, setSelectedService] = useState(allPackages[0]);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Header />

              <main>
                <Hero />
                <About />
                <Portfolio />
                <Services onSelectPackage={setSelectedService} />
                <Order
                  services={allPackages}
                  selectedService={selectedService}
                  onServiceChange={setSelectedService}
                />
                <Contact />
              </main>
              <Footer />
            </>
          }
        ></Route>

        <Route path="/portfolio/graphics" element={<Graphics />} />
        <Route path="/portfolio/ad-videos" element={<AdVideo />} />
        <Route
          path="/portfolio/business-website"
          element={<BusinessWebstie />}
        />
        <Route
          path="/portfolio/portfolio-website"
          element={<PortfolioWebsite />}
        />
        <Route
          path="/portfolio/ecommerce-website"
          element={<EcommerceWebsite />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
