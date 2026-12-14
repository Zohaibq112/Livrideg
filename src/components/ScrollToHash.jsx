import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/* After a page change: go to the #section in the link, or to the top */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash && !/^#book-/.test(hash)) {
      const id = hash.slice(1);
      const go = () => { const el = document.getElementById(id); if (el) el.scrollIntoView(); };
      requestAnimationFrame(() => setTimeout(go, 60));
    } else if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}
