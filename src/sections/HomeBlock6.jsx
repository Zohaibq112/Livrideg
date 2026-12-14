import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeBlock6() {
  const { t } = useLang();
  return (
    <><section className="study"><div className="wrap studyG"><div className="sCol rv"><span className="lbl">{t("Her signature")}</span><h2>{t("A study in colour, texture & light.")}</h2><p className="big">{t("Mirror sequins sculpted into a headpiece. Crystals scattered over glowing skin. Iridescent fabric catching the light. Livia treats the face as a canvas – and keeps every line clean.")}</p><ul className="mats"><li>{t("Crystals")}</li><li>{t("Pearls")}</li><li>{t("Sequins")}</li><li>{t("Feathers")}</li><li>{t("Glitter")}</li><li>{t("Gems")}</li></ul></div><div className="collage rv"><img className="c1" src="/assets/sequin-800.webp" srcSet="/assets/sequin-800.webp 800w, /assets/sequin-1400.webp 1400w" width="800" height="1067" sizes="(max-width:860px) 60vw, 26vw" alt={t("Purple mirror-sequin headpiece with crystals")} loading="lazy" /><img className="c2" src="/assets/pearls-800.webp" srcSet="/assets/pearls-800.webp 540w" width="540" height="960" sizes="(max-width:860px) 46vw, 18vw" alt={t("Crystals on the skin and layered pearls")} loading="lazy" /><img className="c3" src="/assets/iris-800.webp" srcSet="/assets/iris-800.webp 800w, /assets/iris-1400.webp 1400w" width="800" height="1067" sizes="(max-width:860px) 46vw, 18vw" alt={t("Iridescent cape and feathered lashes")} loading="lazy" /></div></div></section></>
  );
}
