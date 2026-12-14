import { useMemo, useState } from "react";
import { useLang } from "../i18n/LangContext";
import { SERVICES } from "../data";
import { WHATSAPP } from "../config";

const LOOKS = ["Clean beauty", "Glam", "Creative & bold", "Not sure yet"];

export default function Booking({ picked, setPicked }) {
  const { t, lang } = useLang();
  const [d, setD] = useState({ name: "", phone: "", date: "", time: "", loc: "", ppl: "1", look: "", notes: "" });
  const [eSvc, setESvc] = useState("");
  const [eName, setEName] = useState("");
  const [done, setDone] = useState(false);
  const set = (k) => (e) => { setD({ ...d, [k]: e.target.value }); if (k === "name" && e.target.value.trim()) setEName(""); };
  const toggle = (k) => { setPicked(picked.includes(k) ? picked.filter((x) => x !== k) : [...picked, k]); setESvc(""); };

  const fmtD = (v) => { if (!v) return ""; const x = new Date(v + "T12:00:00"); return isNaN(x) ? v : x.toLocaleDateString(lang === "hu" ? "hu-HU" : "en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }); };
  const message = useMemo(() => {
    const L = [t("Hi Livia, I would love to book with you."), ""];
    const s = SERVICES.filter((x) => picked.includes(x.k)).map((x) => t(x.value));
    if (s.length) L.push(t("Service") + ": " + s.join(", "));
    if (d.date) L.push(t("Date") + ": " + fmtD(d.date));
    if (d.time) L.push(t("Ready by") + ": " + d.time);
    if (d.loc.trim()) L.push(t("Location") + ": " + d.loc.trim());
    if (d.ppl.trim()) L.push(t("People") + ": " + d.ppl.trim());
    if (d.look) L.push(t("Look") + ": " + t(d.look));
    if (d.notes.trim()) L.push(t("Notes") + ": " + d.notes.trim());
    if (d.name.trim()) L.push("", t("Name") + ": " + d.name.trim());
    if (d.phone.trim()) L.push(t("Phone") + ": " + d.phone.trim());
    L.push("", t("Sent from the Livia Rideg website"));
    return L.join("\n");
  }, [d, picked, lang, t]);
  const href = (WHATSAPP ? "https://wa.me/" + WHATSAPP : "https://wa.me/") + "?text=" + encodeURIComponent(message);
  const filled = picked.length > 0 || d.name.trim();

  const send = (e) => {
    let ok = true;
    if (!picked.length) { setESvc(t("Please choose at least one service.")); ok = false; }
    if (!d.name.trim()) { setEName(t("Please add your name.")); ok = false; } else setEName("");
    if (!ok) { e.preventDefault(); document.getElementById("book").scrollIntoView({ behavior: "smooth" }); return; }
    setDone(true);
  };

  return (
    <section className="dk" id="book">
      <div className="wrap bk">
        <form className="bkForm rv" id="bkForm" noValidate onSubmit={(e) => e.preventDefault()}>
          <span className="lbl">{t("Send a message")}</span>
          <h2>{t("Your booking.")}</h2>
          <p className="bkIntro">{t("Fill in what you know – your WhatsApp message builds itself on the right.")}</p>

          <fieldset className="step"><legend><span>01</span>{t("Service *")}</legend>
            <div className="chips" id="svcChips">
              {SERVICES.map((s) => (
                <label className="chip" key={s.k}><input type="checkbox" value={s.value} checked={picked.includes(s.k)} onChange={() => toggle(s.k)} /><span>{t(s.chip)}</span></label>
              ))}
            </div>
            <p className="err" id="eSvc">{eSvc}</p>
          </fieldset>

          <fieldset className="step"><legend><span>02</span>{t("Your details")}</legend>
            <div className="grid2">
              <div className="f"><label htmlFor="bName">{t("Name *")}</label><input id="bName" autoComplete="name" value={d.name} onChange={set("name")} /><span className="err" id="eName">{eName}</span></div>
              <div className="f"><label htmlFor="bPhone">{t("Phone")}</label><input id="bPhone" type="tel" autoComplete="tel" placeholder="+36 …" value={d.phone} onChange={set("phone")} /></div>
              <div className="f"><label htmlFor="bDate">{t("Date")}</label><input id="bDate" type="date" value={d.date} onChange={set("date")} /></div>
              <div className="f"><label htmlFor="bTime">{t("Ready by")}</label><input id="bTime" type="time" value={d.time} onChange={set("time")} /></div>
              <div className="f"><label htmlFor="bLoc">{t("Location")}</label><input id="bLoc" placeholder={t("Budapest, studio or venue")} value={d.loc} onChange={set("loc")} /></div>
              <div className="f"><label htmlFor="bPpl">{t("Number of people")}</label><input id="bPpl" type="number" min="1" inputMode="numeric" value={d.ppl} onChange={set("ppl")} /></div>
            </div>
          </fieldset>

          <fieldset className="step"><legend><span>03</span>{t("The look")}</legend>
            <div className="chips" id="styChips">
              {LOOKS.map((l) => (
                <label className="chip" key={l}><input type="radio" name="sty" value={l} checked={d.look === l} onChange={set("look")} /><span>{t(l)}</span></label>
              ))}
            </div>
            <div className="f" style={{ marginTop: "22px" }}><label htmlFor="bNotes">{t("Describe the look or idea")}</label><textarea id="bNotes" placeholder={t("Dress, concept, colours, hair, skin type, inspiration…")} value={d.notes} onChange={set("notes")}></textarea></div>
          </fieldset>

          <div className="bkSend">
            <a className="btn white" id="waSend" href={href} target="_blank" rel="noopener" onClick={send}>
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.4-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.8 11.9 11.9 0 004.6 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2s.2-1.1.2-1.2-.2-.2-.4-.3z" /></svg>
              {t("Send on WhatsApp")}
            </a>
            <p>{t("WhatsApp opens with your message ready – just press send. Name and a service are required.")}</p>
          </div>
          <div className={"done" + (done ? " on" : "")} id="bkDone" role="status" aria-live="polite">
            <h3>{t("Almost done")}</h3>
            <p>{t("Your message is ready in WhatsApp. Press send and Livia will reply as soon as possible.")}</p>
          </div>
        </form>

        <aside className="phone rv" aria-label={t("Message preview")}>
          <div className="ph">
            <div className="phTop"><img src="/assets/livia-800.webp" width="800" height="800" alt="" /><div><b>Livia Rideg</b><small>WhatsApp</small></div></div>
            <div className="phBody"><div className={"bub" + (filled ? "" : " empty")} id="msgPreview">{filled ? message : t("Your message appears here as you fill in the form.")}</div></div>
            <div className="phBar"><span>{t("Message")}</span><i></i></div>
          </div>
        </aside>
      </div>
    </section>
  );
}
