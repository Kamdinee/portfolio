import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";

/*
  A link in the text that shows a small preview of the page it leads to.
  The card opens above the link (below when there is no room), and slides a little with the pointer.
  Only with a mouse or the keyboard: on touch screens it is a plain link.
*/
const W = 264;
const H = 214;

export default function LinkPreview({ href, image, title, children }) {
  const ref = useRef(null);
  const [card, setCard] = useState(null);

  const open = (clientX) => {
    // the link can wrap on two lines: use the line under the pointer
    const rects = Array.from(ref.current.getClientRects());
    const r = rects[0];
    if (!r) return;
    const cx = clientX === undefined ? r.left + r.width / 2 : clientX;
    const mid = r.left + r.width / 2;
    const x = mid + (cx - mid) * 0.35 - W / 2;
    const above = r.top > H + 80;
    setCard({
      left: Math.max(12, Math.min(window.innerWidth - W - 12, x)),
      top: above ? r.top - H - 10 : r.bottom + 10,
      above,
    });
  };
  const close = () => setCard(null);
  const mouse = (e) => e.pointerType === "mouse" && open(e.clientX);

  return (
    <>
      <a
        ref={ref}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="ul"
        onPointerEnter={mouse}
        onPointerMove={mouse}
        onPointerLeave={close}
        onFocus={() => ref.current.matches(":focus-visible") && open()}
        onBlur={close}
        onClick={close}
      >
        {children}
      </a>
      {card &&
        createPortal(
          <div
            className={`link-preview ${card.above ? "is-above" : "is-below"}`}
            style={{ left: card.left, top: card.top, width: W }}
            aria-hidden="true"
          >
            <img src={image} alt="" />
            <span className="link-preview-title">{title}</span>
            <span className="link-preview-url">{href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
          </div>,
          document.body
        )}
    </>
  );
}
