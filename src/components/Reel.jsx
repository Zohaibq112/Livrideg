import { useEffect, useRef, useState } from "react";
import { useLang } from "../i18n/LangContext";

/* Autoplaying muted reel. The animated WebP shows until the video really plays. */
export default function Reel({ name, label, small, title, className = "reel rv" }) {
  const { t } = useLang();
  const v = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const userRef = useRef(false);

  useEffect(() => {
    const video = v.current;
    if (!video) return;
    video.muted = true; video.defaultMuted = true; video.playsInline = true;
    const go = () => { if (userRef.current) return; const p = video.play(); if (p && p.catch) p.catch(() => {}); };
    const on = () => { if (video.currentTime > 0 && !video.paused) setPlaying(true); };
    video.addEventListener("playing", on);
    video.addEventListener("timeupdate", on);
    go();
    let lt = -1;
    const watchdog = setInterval(() => {
      if (userRef.current) return;
      if (video.paused || video.currentTime === lt) { setPlaying(false); go(); }
      lt = video.currentTime;
    }, 1600);
    let io;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) go(); }), { threshold: 0.2 });
      io.observe(video);
    }
    return () => { clearInterval(watchdog); io && io.disconnect(); video.removeEventListener("playing", on); video.removeEventListener("timeupdate", on); };
  }, []);

  const toggle = () => {
    const video = v.current;
    if (video.paused) { userRef.current = false; setUserPaused(false); video.play(); }
    else { userRef.current = true; setUserPaused(true); video.pause(); }
  };

  return (
    <div className={className + (userPaused ? " paused" : "")}>
      <img className="reel-anim" src={`/assets/reel-${name}-anim.webp`} alt="" aria-hidden="true" decoding="async" />
      <video ref={v} className={playing ? "is-playing" : undefined} autoPlay muted loop playsInline preload="auto"
        poster={`/assets/reel-${name}-poster.webp`} aria-label={t(label)}>
        <source src={`/assets/reel-${name}.mp4`} type="video/mp4" />
      </video>
      <button className="tg" type="button" aria-label={t(userPaused ? "Play video" : "Pause video")} onClick={toggle}>
        <svg className="ps" viewBox="0 0 14 14" fill="currentColor"><rect x="2" y="1" width="3" height="12" /><rect x="9" y="1" width="3" height="12" /></svg>
        <svg className="pl" viewBox="0 0 14 14" fill="currentColor"><path d="M3 1l10 6-10 6z" /></svg>
      </button>
      <div className="cap"><small>{t(small)}</small><b>{t(title)}</b></div>
    </div>
  );
}
