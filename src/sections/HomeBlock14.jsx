import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeBlock14() {
  const { t } = useLang();
  return (
    <><section className="bl" style={{"paddingTop": "110px"}}><div className="wrap"><div className="rv"><h2>{t("The Livia Rideg signature")}</h2></div><div className="qual rv"><div><small>01</small><h3>{t("Creative")}</h3><p>{t("Bold ideas, crystals, colour and texture.")}</p></div><div><small>02</small><h3>{t("Clean")}</h3><p>{t("Precise lines and luminous skin.")}</p></div><div><small>03</small><h3>{t("Versatile")}</h3><p>{t("Beauty, glam, bridal, hair and editorial.")}</p></div><div><small>04</small><h3>{t("Educator")}</h3><p>{t("Technique she also teaches to others.")}</p></div></div></div></section></>
  );
}
