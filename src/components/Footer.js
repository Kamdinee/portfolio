import React from "react";

/* Bottom of every page: a hand-drawn line, the name, and the email for contact. */
export default function Footer() {
  return (
    <footer className="footer">
      <svg className="footer-line" viewBox="0 0 580 10" preserveAspectRatio="none" aria-hidden="true">
        <path d="M1 6 C 90 4.6, 190 5.4, 290 5 S 470 4.2, 520 5.6 S 566 6.4, 579 4.4" />
      </svg>
      <div className="footer-row">
        <span className="footer-sign">kamdine</span>
        <a className="ul footer-mail" href="mailto:kamdine.hzd@gmail.com">
          kamdine.hzd@gmail.com
        </a>
      </div>
    </footer>
  );
}
