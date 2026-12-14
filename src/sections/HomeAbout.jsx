import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeAbout() {
  const { t } = useLang();
  return (
    <><section className="artist bl" id="about"><div className="ph"><img src="/assets/livia-800.webp" width="800" height="800" alt={t("Portrait of makeup artist Livia Rideg")} loading="lazy" /></div><div className="tx rv"><span className="lbl">{t("The artist")}</span><h2>{t("Makeup artist, hair stylist & educator.")}</h2><p>{t("Livia Rideg is a makeup artist, hair stylist and educator based in Budapest. Her work moves between refined beauty, confident glam, bridal looks and bold creative makeup made for the lens.")}</p><p>{t("Alongside her own projects she teaches makeup, sharing technique and creativity with other artists.")}</p><div className="facts"><div><small>Instagram</small><b><a href="https://www.instagram.com/livridegofficial/" target="_blank" rel="noopener">@livridegofficial</a></b></div><div><small>{t("Bridal")}</small><b><a href="https://www.instagram.com/livridegbridalbeauty/" target="_blank" rel="noopener">@livridegbridalbeauty</a></b></div></div></div></section></>
  );
}
