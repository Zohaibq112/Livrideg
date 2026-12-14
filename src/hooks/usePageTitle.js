import { useEffect } from "react";
import { useLang } from "../i18n/LangContext";

export default function usePageTitle(title) {
  const { t, lang } = useLang();
  useEffect(() => { document.title = t(title); }, [title, lang, t]);
}
