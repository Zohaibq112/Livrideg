import { useEffect, useRef } from "react";

/* Fade-up on scroll for every .rv element, and the service rows (.sr-row) on the home page */
export default function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = root.querySelectorAll(".rv");
    const rows = root.querySelectorAll(".sr-row");
    const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach((e) => e.classList.add("in"));
      rows.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((e) => io.observe(e));
    const sr = root.querySelector(".sr");
    if (sr) sr.classList.add("js");
    const io2 = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io2.unobserve(e.target); } }),
      { rootMargin: "0px 0px -12% 0px" }
    );
    rows.forEach((r) => io2.observe(r));
    const tm = setTimeout(() => rows.forEach((r) => { if (r.getBoundingClientRect().top < innerHeight) r.classList.add("in"); }), 2500);
    return () => { io.disconnect(); io2.disconnect(); clearTimeout(tm); };
  }, []);
  return ref;
}
