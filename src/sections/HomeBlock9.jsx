import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeBlock9() {
  const { t } = useLang();
  return (
    <><div className="banner"><img src="/assets/sequin-800.webp" srcSet="/assets/sequin-800.webp 800w, /assets/sequin-1400.webp 1400w" width="800" height="1067" sizes="100vw" alt="" loading="lazy" /><div className="rv"><h2>{t("Beauty is in the details.")}</h2><small>{t("Makeup · Hair · Artistry")}</small></div></div></>
  );
}
