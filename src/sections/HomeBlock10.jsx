import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeBlock10() {
  const { t } = useLang();
  return (
    <><section><div className="wrap split"><div className="duo rv"><img src="/assets/bride-bw-800.webp" srcSet="/assets/bride-bw-800.webp 720w" width="720" height="1280" sizes="(max-width:860px) 70vw, 32vw" alt={t("Bridal hair in long waves")} loading="lazy" /><img src="/assets/blazer-800.webp" srcSet="/assets/blazer-800.webp 720w" width="720" height="1280" sizes="(max-width:860px) 50vw, 22vw" alt={t("Sleek editorial hair with a white blazer and tulle at sunrise")} loading="lazy" /></div><div className="rv"><span className="lbl">{t("Makeup + Hair")}</span><h2>{t("Makeup & hair, beautifully considered.")}</h2><p className="big">{t("As both makeup artist and hair stylist, Livia creates the whole look – from the first brushstroke to the final pin, conceived as one balanced picture.")}</p><a className="arrow" href="#portfolio">{t("View the work")}</a></div></div></section></>
  );
}
