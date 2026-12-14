import { useLang } from "../i18n/LangContext";
import Reel from "./Reel";

export default function Reels() {
  const { t } = useLang();
  return (
    <section id="reels">
      <div className="wrap">
        <div className="ahead rv" style={{ marginBottom: 0 }}>
          <div><span className="lbl">{t("Behind the work")}</span><h2>{t("In motion")}</h2></div>
          <p>{t("A sunrise shoot, backstage at GDI Solutions Day 2026 and an iconic bride.")}</p>
        </div>
        <div className="reels">
          <Reel name="sunrise" label="Reel: a shoot built around the sunrise" small="Editorial shoot" title="Sunrise" />
          <Reel name="backstage" label="Reel: backstage at GDI Solutions Day 2026" small="GDI Solutions Day 2026" title="Backstage" />
          <Reel name="bride" label="Reel: iconic bride" small="Bridal" title="Iconic bride" />
        </div>
      </div>
    </section>
  );
}
