import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function ServicesBlock4() {
  const { t } = useLang();
  return (
    <><section className="bl"><div className="wrap"><div className="rv"><span className="lbl">{t("How it works")}</span><h2>{t("Three simple steps")}</h2></div><div className="qual q3 rv"><div><small>01</small><h3>{t("Choose")}</h3><p>{t("Pick your service and add your details.")}</p></div><div><small>02</small><h3>{t("Send")}</h3><p>{t("WhatsApp opens with your message ready to send.")}</p></div><div><small>03</small><h3>{t("Plan")}</h3><p>{t("Livia replies with availability and a personal quote.")}</p></div></div></div></section></>
  );
}
