import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeIntro() {
  const { t } = useLang();
  return (
    <><section id="intro"><div className="wrap split rev"><div className="ph rv"><img src="/assets/red-800.webp" srcSet="/assets/red-800.webp 720w" width="720" height="1280" sizes="(max-width:860px) 100vw, 45vw" alt={t("Editorial look – model in a red gown on white stairs")} loading="lazy" /></div><div className="rv" style={{"maxWidth": "560px", "marginLeft": "auto"}}><span className="lbl">Livia Rideg</span><h2>{t("Makeup that tells a story.")}</h2><p className="big">{t("From clean, luminous skin to sculptural, jewelled creations – every look is built with intention, precision and a clear idea of the image it belongs to.")}</p></div></div></section></>
  );
}
