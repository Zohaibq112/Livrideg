import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeFaq() {
  const { t } = useLang();
  return (
    <><section id="faq"><div className="wrap faq"><div className="rv"><span className="lbl">{t("FAQ")}</span><h2>{t("Questions, answered.")}</h2></div><div className="rv"><details><summary>{t("Where is Livia based?")}</summary><p>{t("Livia is based in Budapest, Hungary.")}</p></details><details><summary>{t("What does she offer?")}</summary><p>{t("Beauty, glam and bridal makeup, hair styling, creative and editorial makeup for shoots and events, and makeup education.")}</p></details><details><summary>{t("Does she also do hair?")}</summary><p>{t("Yes. Livia is a makeup artist and hair stylist, so she can create the complete look.")}</p></details><details><summary>{t("Where can I see her bridal work?")}</summary><p>{t("On her bridal Instagram page, @livridegbridalbeauty, and in the bridal section of this site.")}</p></details><details><summary>{t("Does she teach makeup?")}</summary><p>{t("Yes, Livia is a makeup educator. Use the “Learn with Livia” form to tell her what you would like to learn.")}</p></details><details><summary>{t("How do I get in touch?")}</summary><p>{t("Send Livia a message on Instagram at @livridegofficial, or for weddings at @livridegbridalbeauty.")}</p></details></div></div></section></>
  );
}
