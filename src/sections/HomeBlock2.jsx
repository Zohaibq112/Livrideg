import { Link } from "react-router-dom";
import { useLang } from "../i18n/LangContext";

export default function HomeBlock2() {
  const { t } = useLang();
  return (
    <><div className="shine" aria-hidden="true"><div className="shine-track"><span>{t("Crystals")}</span><i></i><span>{t("Pearls")}</span><i></i><span>{t("Sequins")}</span><i></i><span>{t("Feathers")}</span><i></i><span>{t("Iridescence")}</span><i></i><span>{t("Colour")}</span><i></i><span>{t("Texture")}</span><i></i><span>{t("Light")}</span><i></i><span>{t("Crystals")}</span><i></i><span>{t("Pearls")}</span><i></i><span>{t("Sequins")}</span><i></i><span>{t("Feathers")}</span><i></i><span>{t("Iridescence")}</span><i></i><span>{t("Colour")}</span><i></i><span>{t("Texture")}</span><i></i><span>{t("Light")}</span><i></i></div></div></>
  );
}
