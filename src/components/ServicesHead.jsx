import { useLang } from "../i18n/LangContext";

const QUICK = [["bridal", "Bridal"], ["beauty", "Beauty & glam"], ["creative", "Creative"], ["event", "Events"], ["hair", "Hair"], ["education", "Education"]];

export default function ServicesHead({ onPick }) {
  const { t } = useLang();
  return (
    <section className="svh bl">
      <div className="wrap svhG">
        <div className="rv">
          <span className="lbl">{t("Services · Budapest")}</span>
          <h1>{t("Services & booking.")}</h1>
          <p className="big">{t("Bridal makeup and hair, beauty and glam, creative shoots, events and makeup education. Choose your service, add your details and send it to Livia on WhatsApp – the message is written for you.")}</p>
          <div className="qlinks">
            {QUICK.map(([k, label]) => <a key={k} href="#book" onClick={() => onPick(k)}>{t(label)}</a>)}
          </div>
        </div>
        <div className="svhNote rv">
          <p><b>{t("Based in Budapest.")}</b> {t("Pricing depends on the service, the number of people and the project. Every enquiry receives a personal quote.")}</p>
          <a className="btn fill" href="#book">{t("Start your booking")}</a>
        </div>
      </div>
    </section>
  );
}
