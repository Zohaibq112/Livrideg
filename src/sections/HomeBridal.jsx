import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeBridal() {
  const { t } = useLang();
  return (
    <><section className="bl" id="bridal"><div className="wrap"><div className="split"><div className="rv"><span className="lbl">{t("The bridal experience")}</span><h2>{t("Your most beautiful day.")}</h2><p className="big">{t("A calm, considered bridal look designed around you – from the first conversation to the final touch. See more on her bridal page")}{" "}<a href="https://www.instagram.com/livridegbridalbeauty/" target="_blank" rel="noopener" style={{"textDecoration": "underline"}}>@livridegbridalbeauty</a>.</p><div className="btns"><a className="btn fill" href="https://www.instagram.com/livridegbridalbeauty/" target="_blank" rel="noopener">{t("See her bridal work")}</a></div></div><div className="stag rv"><img src="/assets/bride-800.webp" srcSet="/assets/bride-800.webp 720w" width="720" height="1280" sizes="(max-width:860px) 50vw, 22vw" alt={t("Bride with long waves")} loading="lazy" /><img src="/assets/bride-color-800.webp" srcSet="/assets/bride-color-800.webp 720w" width="720" height="1280" sizes="(max-width:860px) 50vw, 22vw" alt={t("Bride in a floral-train gown")} loading="lazy" /></div></div><div className="steps rv"><div><small>01</small><h3>{t("Discover")}</h3><p>{t("Your vision, your dress and your personal style.")}</p></div><div><small>02</small><h3>{t("Create")}</h3><p>{t("Makeup and hair designed as one complete look.")}</p></div><div><small>03</small><h3>{t("Experience")}</h3><p>{t("A calm, beautiful start to your wedding day.")}</p></div></div></div></section></>
  );
}
