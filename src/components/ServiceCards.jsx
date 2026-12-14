import { useLang } from "../i18n/LangContext";
import { SERVICES } from "../data";

export default function ServiceCards({ picked, onToggle }) {
  const { t } = useLang();
  return (
    <section id="services">
      <div className="wrap">
        <div className="ahead rv">
          <div><span className="lbl">{t("What Livia offers")}</span><h2>{t("Choose your service")}</h2></div>
          <p>{t("Tap “Choose” and the service is added to your WhatsApp message below.")}</p>
        </div>
        <div className="svcs">
          {SERVICES.map((s) => {
            const on = picked.includes(s.k);
            return (
              <article key={s.k} className={"sv rv" + (on ? " on" : "")} id={"svc-" + s.k}>
                <div className="svI"><img src={s.img} srcSet={s.srcSet} width={s.w} height={s.h} sizes="(max-width:640px) 92vw, (max-width:1024px) 46vw, 30vw" alt={t(s.alt)} loading="lazy" /></div>
                <small>{t(s.tag)}</small>
                <h3>{t(s.title)}</h3>
                <p>{t(s.text)}</p>
                <button className="btn out" type="button" onClick={() => onToggle(s.k)}>{t(on ? "Added ✓" : "Choose")}</button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
