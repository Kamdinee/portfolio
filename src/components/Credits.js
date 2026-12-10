import React, { useContext } from "react";
import "../styles/Credits.css";
import { LanguageContext } from "../LanguageContext";

export default function Credits() {
  const { t } = useContext(LanguageContext);
  return (
    <footer id="credits">
      <div className="ending-credits">
        {t("footer.inspired")}{" "}
        <a href="https://github.com/gazijarin/Gazi" target="_blank" rel="noopener noreferrer">
          Gazi Jarin
        </a>
        .
      </div>
    </footer>
  );
}
