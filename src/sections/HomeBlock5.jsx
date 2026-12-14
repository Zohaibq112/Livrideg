import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeBlock5() {
  const { t } = useLang();
  return (
    <><section><div className="wrap where"><div className="rv"><span className="lbl">{t("Budapest · Hungary")}</span><h2>{t("Based in Budapest.")}</h2></div><div className="rv" style={{"paddingTop": "44px"}}><p>{t("Livia works on photo shoots, backstage at events and with brides – creating makeup and hair that hold up to the camera and still feel like the person wearing them.")}</p><a className="arrow" href="https://ig.me/m/livridegofficial" target="_blank" rel="noopener">{t("Message Livia on Instagram")}</a></div></div></section></>
  );
}
