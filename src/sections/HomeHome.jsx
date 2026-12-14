import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeHome() {
  const { t } = useLang();
  return (
    <><section className="hero" id="home"><img className="hone" src="/assets/sequin-800.webp" srcSet="/assets/sequin-800.webp 800w, /assets/sequin-1400.webp 1400w" width="800" height="1067" sizes="(max-width:700px) 100vw, 62vw" alt={t("Creative makeup by Livia Rideg – purple mirror-sequin headpiece, crystals and an iridescent top")} fetchpriority="high" /><div className="wrap"><span className="lbl">{t("Makeup Artist · Budapest")}</span><h1>{t("Makeup with an artist's eye.")}</h1><p>{t("Makeup artist, hair stylist & educator – beauty, glam, bridal and creative editorial looks.")}</p><div className="btns"><a className="btn white" href="#education">{t("Learn with Livia")}</a><Link to="/services#book" className="btn ghost">{t("Book a service")}</Link></div><div className="hbar"><span>{t("Beauty · Glam · Bridal · Creative")}</span><a href="#intro">{t("Scroll ↓")}</a></div></div></section></>
  );
}
