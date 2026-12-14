import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext";
import NavLink from "./NavLink";

const LINKS = [
  ["#home", "Home"], ["#about", "About"], ["/services", "Services"], ["#portfolio", "Portfolio"],
  ["#bridal", "Bridal"], ["#education", "Education"], ["#faq", "FAQ"],
];

export default function Header({ page }) {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);
  const last = useRef(0);

  // hide the header while scrolling down, show it again when scrolling up
  useEffect(() => {
    let tick = false;
    last.current = window.scrollY;
    const onScroll = () => {
      if (tick) return;
      tick = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (document.body.classList.contains("open")) setUp(false);
        else if (y > 140 && y > last.current + 4) setUp(true);
        else if (y < last.current - 4 || y <= 140) setUp(false);
        last.current = y;
        tick = false;
      });
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // mobile menu (the CSS uses body.open)
  useEffect(() => {
    document.body.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => () => { document.body.classList.remove("open"); document.body.style.overflow = ""; }, []);

  const home = page === "home";
  return (
    <>
      <header className={"hd" + (up ? " up" : "")} id="hd" onFocus={() => setUp(false)}>
        <div className="wrap">
          <NavLink page={page} to={home ? "#home" : "/"} className="brand">Livia Rideg<small>{t("Makeup · Hair · Education")}</small></NavLink>
          <nav className="nav" aria-label={t("Main")}>
            {LINKS.map(([to, label]) => (
              <NavLink key={to} page={page} to={!home && to === "#home" ? "/" : to}
                {...(!home && to === "/services" ? { "aria-current": "page", style: { borderColor: "var(--ink)" } } : {})}>{t(label)}</NavLink>
            ))}
          </nav>
          <div className="hdR">
            <div className="lang" role="group" aria-label={t("Language")}>
              <button type="button" aria-pressed={lang === "hu"} onClick={() => setLang("hu")}>HU</button><i></i>
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
            </div>
            <NavLink page={page} to="#education" className="btn fill">{t("Learn with Livia")}</NavLink>
          </div>
          <button className="burger" id="burger" aria-label={t(open ? "Close menu" : "Open menu")} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}><span></span></button>
        </div>
      </header>
      <nav className="mnav" id="mnav" aria-label={t("Mobile")}>
        {LINKS.map(([to, label]) => (
          <NavLink key={to} page={page} to={!home && to === "#home" ? "/" : to} onClick={() => setOpen(false)}>{t(label)}</NavLink>
        ))}
        <NavLink page={page} to="#education" className="btn fill" onClick={() => setOpen(false)}>{t("Learn with Livia")}</NavLink>
      </nav>
    </>
  );
}
