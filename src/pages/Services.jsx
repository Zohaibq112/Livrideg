import ServicesBlock4 from "../sections/ServicesBlock4";
import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import ServicesHead from "../components/ServicesHead";
import ServiceCards from "../components/ServiceCards";
import Booking from "../components/Booking";
import Header from "../components/Header";
import Footer from "../components/Footer";
import useReveal from "../hooks/useReveal";
import usePageTitle from "../hooks/usePageTitle";
import "../styles/services.css";

export default function Services() {
  const ref = useReveal();
  usePageTitle("Services & Booking | Livia Rideg Budapest");
  const [picked, setPicked] = useState([]);
  const location = useLocation();
  const pick = (k) => setPicked((p) => (p.includes(k) ? p : [...p, k]));
  const toggle = (k) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));
  // /services#book-bridal pre-selects a service and scrolls to the form
  useEffect(() => {
    const m = location.hash.match(/^#book-(\w+)/);
    if (m) {
      pick(m[1] === "events" ? "event" : m[1]);
      setTimeout(() => document.getElementById("book")?.scrollIntoView(), 80);
    }
  }, [location.hash]);
  return (
    <div className="pg-services" ref={ref}>
      <a className="skip" href="#main">Skip to content</a>
      <Header page="services" />
      <main id="main">
        <ServicesHead onPick={pick} />
        <ServiceCards picked={picked} onToggle={toggle} />
        <Booking picked={picked} setPicked={setPicked} />
        <ServicesBlock4 />
      </main>
      <Footer page="services" />
    </div>
  );
}
