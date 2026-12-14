import { useLang } from "../i18n/LangContext";
import NavLink from "./NavLink";

export default function Footer({ page }) {
  const { t } = useLang();
  const home = page === "home";
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <div className="fbrand"><span className="brand">Livia Rideg<small>{t("Makeup · Hair · Education")}</small></span></div>
            <p style={{ marginTop: "20px", font: "600 10px/1.6 var(--sans)", letterSpacing: ".2em", textTransform: "uppercase", color: "rgba(255,255,255,.5)" }}>{t("Makeup artist · Budapest")}</p>
          </div>
          <div>
            <ul>
              <li><NavLink page={page} to={home ? "#home" : "/"}>{t("Home")}</NavLink></li>
              <li><NavLink page={page} to="#about">{t("About")}</NavLink></li>
              <li><NavLink page={page} to="/services">{t("Services")}</NavLink></li>
              <li><NavLink page={page} to="#portfolio">{t("Portfolio")}</NavLink></li>
              <li><NavLink page={page} to="#bridal">{t("Bridal")}</NavLink></li>
              <li><NavLink page={page} to="#education">{t("Education")}</NavLink></li>
              <li><NavLink page={page} to="#faq">{t("FAQ")}</NavLink></li>
            </ul>
          </div>
          <div>
            <ul className="one">
              <li><a href="https://www.instagram.com/livridegofficial/" target="_blank" rel="noopener">Instagram</a></li>
              <li><a href="https://www.instagram.com/livridegbridalbeauty/" target="_blank" rel="noopener">{t("Bridal Instagram")}</a></li>
              <li>{t("Budapest · Hungary")}</li>
            </ul>
          </div>
        </div>
        <div className="fb"><span>{t("© 2026 Livia Rideg")}</span><span>{t("All rights reserved")}</span></div>
      </div>
    </footer>
  );
}
