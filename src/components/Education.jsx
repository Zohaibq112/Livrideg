import { useState } from "react";
import { useLang } from "../i18n/LangContext";
import { INSTAGRAM_DM } from "../config";
import Reel from "./Reel";

const TOPICS = ["Skin & beauty", "Glam", "Bridal makeup & hair", "Creative makeup", "Something else"];
const LEVELS = ["Beginner", "I do my own makeup", "Makeup artist"];
const LEARN = [
  ["Skin & beauty", "Clean, luminous skin and precise, natural-looking makeup."],
  ["Glam", "Defined eyes, sculpted features and a statement lip."],
  ["Bridal makeup & hair", "Long-lasting bridal looks with the hair to match."],
  ["Creative makeup", "Crystals, sequins, colour and texture – ideas brought to life."],
];

function copyText(text) {
  const ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;opacity:0";
  document.body.appendChild(ta); ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  document.body.removeChild(ta);
  try { if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(() => {}); } catch (e) {}
}

export default function Education() {
  const { t, lang } = useLang();
  const [f, setF] = useState({ Name: "", Email: "", Topic: "", Level: "", Message: "" });
  const [err, setErr] = useState({});
  const [done, setDone] = useState(false);
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => { setF({ ...f, [k]: e.target.value }); setErr({ ...err, [k]: "" }); };

  const fmt = (v) => { const d = new Date(v + "T12:00:00"); return isNaN(d) ? v : d.toLocaleDateString(lang === "hu" ? "hu-HU" : "en-GB", { day: "numeric", month: "long", year: "numeric" }); };
  const compose = () => {
    const L = [t("Hi Livia, I would love to send you an inquiry."), ""];
    Object.entries(f).forEach(([k, v]) => { v = v.trim(); if (v) L.push(t(k) + ": " + t(v)); });
    L.push("", t("Sent from the Livia Rideg website"));
    return L.join("\n");
  };
  const submit = (e) => {
    e.preventDefault();
    const er = {};
    if (!f.Name.trim()) er.Name = t("Please add your name.");
    if (!f.Topic) er.Topic = t("Please choose an inquiry type.");
    if (f.Email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.Email.trim())) er.Email = t("Please check the email address.");
    setErr(er);
    if (Object.keys(er).length) { document.getElementById({ Name: "nm", Topic: "ty", Email: "em" }[Object.keys(er)[0]])?.focus(); return; }
    copyText(compose());
    window.open(INSTAGRAM_DM, "_blank", "noopener");
    setDone(true);
  };
  const field = (k) => "f" + (err[k] ? " bad" : "");

  return (
    <section className="dk eduS" id="education">
      <div className="wrap">
        <div className="eduTop">
          <div className="rv">
            <span className="lbl">{t("Makeup education")}</span>
            <h2>{t("Learn with Livia.")}</h2>
            <p className="big">{t("Livia is a makeup artist, hair stylist and educator. She shares the technique, discipline and creativity behind her work – from clean, luminous skin to bold creative looks made for the camera.")}</p>
            <ol className="learn">
              {LEARN.map(([h, p], i) => (
                <li key={h}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{t(h)}</h3><p>{t(p)}</p></div></li>
              ))}
            </ol>
          </div>
          <figure className="eduVid rv">
            <Reel name="backstage" className="reel" label="Livia working backstage at GDI Solutions Day 2026" small="Livia at work" title="Backstage" />
            <figcaption>{t("Livia at work – backstage at GDI Solutions Day 2026.")}</figcaption>
          </figure>
        </div>
        <div className="eduForm rv">
          <div className="efHead">
            <span className="lbl">{t("Education request")}</span>
            <h3>{t("Tell Livia what you want to learn.")}</h3>
            <p>{t("Your request is copied and her Instagram chat opens – paste it and send. She will reply personally.")}</p>
          </div>
          <form className="form" id="form" noValidate onSubmit={submit}>
            <div className={field("Name")}><label htmlFor="nm">{t("Name *")}</label><input id="nm" name="Name" autoComplete="name" required value={f.Name} onChange={set("Name")} /><span className="err">{err.Name}</span></div>
            <div className={field("Email")}><label htmlFor="em">{t("Email")}</label><input id="em" name="Email" type="email" autoComplete="email" value={f.Email} onChange={set("Email")} /><span className="err">{err.Email}</span></div>
            <div className={field("Topic")}><label htmlFor="ty">{t("I would like to learn *")}</label>
              <select id="ty" name="Topic" required value={f.Topic} onChange={set("Topic")}><option value="">—</option>{TOPICS.map((o) => <option key={o} value={o}>{t(o)}</option>)}</select><span className="err">{err.Topic}</span></div>
            <div className="f"><label htmlFor="lv">{t("My level")}</label>
              <select id="lv" name="Level" value={f.Level} onChange={set("Level")}><option value="">—</option>{LEVELS.map((o) => <option key={o} value={o}>{t(o)}</option>)}</select><span className="err"></span></div>
            <div className="f full"><label htmlFor="ms">{t("Message")}</label><textarea id="ms" name="Message" placeholder={t("What would you like to improve or learn?")} value={f.Message} onChange={set("Message")}></textarea><span className="err"></span></div>
            <div className="send"><button className="btn white" type="submit">{t("Send request →")}</button><p>{t("Opens Instagram – @livridegofficial")}</p></div>
            <div className={"done" + (done ? " on" : "")} id="done" role="status" aria-live="polite">
              <h3>{t("Thank you")}</h3>
              <p>{t("Your request is copied. Paste it in the Instagram chat and send – Livia will reply personally.")}</p>
              <div className="btns" style={{ marginTop: "18px" }}>
                <a className="btn white" href={INSTAGRAM_DM} target="_blank" rel="noopener">{t("Open Instagram")}</a>
                <button className="btn ghost" type="button" onClick={() => { copyText(compose()); setCopied(true); }}>{t(copied ? "Copied" : "Copy again")}</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
