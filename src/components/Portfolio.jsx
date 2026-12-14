import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext";
import { PORTFOLIO } from "../data";

const FILTERS = [["all", "All"], ["creative", "Creative"], ["editorial", "Editorial"], ["bridal", "Bridal"], ["beauty", "Beauty"]];

export default function Portfolio() {
  const { t } = useLang();
  const [filter, setFilter] = useState("all");
  const [open, setOpen] = useState(-1); // index in the visible list, -1 = closed
  const figRefs = useRef([]);
  const closeRef = useRef(null);
  const visible = PORTFOLIO.filter((p) => filter === "all" || p.c === filter);

  const show = (i) => setOpen((i + visible.length) % visible.length);
  const close = () => {
    if (open < 0) return;
    const item = visible[open];
    setOpen(-1);
    const idx = PORTFOLIO.indexOf(item);
    setTimeout(() => figRefs.current[idx] && figRefs.current[idx].focus(), 0);
  };

  useEffect(() => {
    if (open < 0) return;
    document.body.style.overflow = "hidden";
    closeRef.current && closeRef.current.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(open - 1);
      if (e.key === "ArrowRight") show(open + 1);
    };
    addEventListener("keydown", onKey);
    return () => { removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, filter]);

  const current = open >= 0 ? visible[open] : null;
  return (
    <section id="portfolio">
      <div className="wrap">
        <div className="pfh rv">
          <span className="lbl">{t("Portfolio")}</span>
          <h2>{t("Selected work")}</h2>
          <p>{t("A study in colour, texture and light.")}</p>
          <div className="filters" role="group" aria-label={t("Filter portfolio")}>
            {FILTERS.map(([f, label]) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{t(label)}</button>
            ))}
          </div>
        </div>
        <div className="masonry" id="grid">
          {PORTFOLIO.map((p, i) => {
            const hide = filter !== "all" && p.c !== filter;
            const openThis = () => setOpen(visible.indexOf(p));
            return (
              <figure key={i} ref={(el) => (figRefs.current[i] = el)} className={hide ? "hide" : undefined} data-c={p.c} tabIndex={0}
                onClick={openThis} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openThis(); } }}>
                <img src={p.src} width={p.w} height={p.h} alt={t(p.alt)} loading="lazy" />
                <figcaption>{t(p.cap)}</figcaption>
              </figure>
            );
          })}
        </div>
      </div>
      <div className={"lb" + (current ? " on" : "")} id="lb" role="dialog" aria-modal="true" aria-label={t("Image view")}
        onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
        <button className="x" type="button" aria-label={t("Close")} ref={closeRef} onClick={close}>×</button>
        <button className="pv" type="button" aria-label={t("Previous")} onClick={() => show(open - 1)}>‹</button>
        <img src={current ? current.src : undefined} alt={current ? t(current.alt) : ""} />
        <button className="nx" type="button" aria-label={t("Next")} onClick={() => show(open + 1)}>›</button>
      </div>
    </section>
  );
}
