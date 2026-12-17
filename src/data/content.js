import img1 from "../assets/images/services01.png";
import img2 from "../assets/graphics/02.png";
import img3 from "../assets/images/portfolio.png";
import img4 from "../assets/images/ecommerce.png";
import vid1 from "../assets/videos/10.mp4";

export const siteConfig = {
  brandName: "BrandLyfts",
  whatsappNumber: "2348161683092",
  email: "brandlyfts@gmail.com",
  facebookUrl: "https://www.facebook.com/share/1EvfokK5gx/?mibextid=wwXlfr",
  instagramUrl: "https://instagram.com/your-handle",
  instagramHandle: "@your-handle",
};

export const hero = {
  eyebrow: "Websites & visual content design",
  title: "Elevating your business through digital creativity",
  text: "Professional, mobile-friendly websites and promotional visuals that showcase what you sell, build trust and bring enquiries straight to you.",
};

export const about = {
  eyebrow: "About BrandLyfts",
  title: "A central digital storefront for your business.",
  text: "BrandLyft is a digital creative agency that helps businesses and online entrepreneurs establish a professional digital presence through affordable visually appealing websites and digital content. We design professional, mobile-friendly websites and visual content that help businesses showcase their products and services, build customer trust and receive enquiries with ease; serving as a central digital storefront and business portfolio",
  points: [
    {
      title: "Showcase",
      text: "Your products and services.",
    },
    { title: "Build trust", text: "To lock in customers." },
    { title: "Get enquiries", text: "One tap from visitor to conversation." },
  ],
};

// `variant` draws a decorative placeholder. When you have real work, add an
// `image` field (e.g. image: '/portfolio/site-1.jpg') and it replaces the placeholder.
export const portfolio = {
  eyebrow: "Portfolio",
  title: "What we can do for you",
  items: [
    {
      title: "Service Business Websites",
      caption: "View website sample",
      variant: "website",
      image: img1,
      path: "/portfolio/business-website",
      href: "https://blends-website-mu.vercel.app/",
    },
    {
      title: "E-Commerce Websites",
      caption: "View website sample",
      variant: "Ecommerce",
      image: img4,
      path: "/portfolio/ecommerce-website",
    },
    {
      title: "Portfolio Websites",
      caption: "View website sample",
      variant: "portfolio",
      image: img3,
      path: "/portfolio/portfolio-website",
      href: "https://michael-clinton.vercel.app/",
    },
    {
      title: "Promo Graphics",
      caption: "View graphic samples",
      variant: "graphics",
      image: img2,
      path: "/portfolio/graphics",
    },
    {
      title: "Promo ad videos",
      caption: "View video samples",
      variant: "video",
      video: vid1,
      path: "/portfolio/ad-videos",
    },
  ],
};

export const services = {
  eyebrow: "Products & services",
  title: "Choose your package",
  text: "Select a package and continue to checkout on WhatsApp.",
  groups: [
    {
      title: "Website packages",
      text: "Pick the site that fits your business.",
      info: "N/B: These packages do not include managing paid advertising or guaranteeing sales.",

      packages: [
        {
          name: "Growth Starter",
          price: "₦70,000",
          features: [
            "Mobile-friendly Business/Personal SPW",
            "Up to 5 content sections",
            "Contact Information & Social media integration",
            "Basic product/service showcase (up to 6 items)",
            "Two social media graphics",
            "One revision round",
            "One-month complimentary website management",
            "Delivery in 7 business days",
          ],
        },
        {
          name: "Visibility Presence",
          price: "₦150,000",
          featured: true,
          features: [
            "Comprehensive Business/Personal website",
            "Products/services catalogue",
            "Place-order flow to WhatsApp",
            "Two branded social media graphics",
            "Two promotioanl ad video/reel",
            "Website launch announcement graphic",
            "Two revision rounds",
            "One-month complimentary website management",
            "Delivery in 14 business days",
          ],
        },
      ],
    },
    {
      title: "Visual content packages",
      text: "Graphics and video to promote what you sell.",
      tag: "Visual content package",
      packages: [
        {
          name: "Digital Pack",
          price: "₦15,000",
          features: [
            "Two promotional designs",
            "Sized for Instagram, Facebook & WhatsApp",
            "One rounds of revisions",
            "Brand colours & logo applied",
            "Delivery in 3 business days",
          ],
        },
        {
          name: "Promo Ad Video Pack",
          price: "₦28,500",
          features: [
            "Two short-form promotional ad video",
            "Your products & text",
            "Formats for social media",
            "Two rounds of revisions",
            "Delivery in 5 business days",
          ],
        },
      ],
    },
  ],
  addons: {
    title: "Complementary add-ons",
    text: "Extras that go well with any package. Add them when you order.",
    items: [
      {
        name: "Single-page Business/Personal Website",
        description:
          "A clean professional landing page for your business or portfolio",
        price: "₦50,000",
      },
      {
        name: "Logo Design",
        description: "A clean logo for your brand",
        price: "₦6,000",
      },
      {
        name: "Extra Revisions",
        description: "More edits on any package",
        price: "₦5,000",
      },
      {
        name: "Social media business graphic (2 designs)",
        description: "Two more designs for any campaign",
        price: "₦9,500",
      },
      {
        name: "Short-form promotional video/reel",
        description: "Short video reel for any campaign",
        price: "₦6,000",
      },
      {
        name: "Website Maintenance/Content update",
        description: "Updates and small changes after launch",
        price: "₦10,000/month",
      },
      {
        name: "Custom Domain & Hosting",
        description: "Your website name and online home",
        price: "₦10,000/month",
      },
    ],
  },
};

export const order = {
  eyebrow: "Place order",
  title: "Tell us what you need.",
  text: "Fill in the details, then you will be taken to WhatsApp to confirm and checkout.",
};

export const contact = {
  eyebrow: "Contact us",
  title: "Let’s talk",
};

export const footer = {
  text: "We create professional websites that help online businesses showcase their products and services, share important business information and receive enquiries directly through WhatsApp.",
};
