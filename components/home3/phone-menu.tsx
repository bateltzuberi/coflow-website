"use client";

import { useEffect, useRef, useState } from "react";

/** The phone's menu button (Batel, 2026-12-29): every page of the site, the ones
 *  the top bar has no room for. A laptop has them in the bar, so it is hidden there. */
export function PhoneMenu({ links, open: openLabel, close }: { links: { href: string; label: string }[]; open: string; close: string }) {
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!on) return;
    const away = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOn(false);
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOn(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", key);
    };
  }, [on]);

  return (
    <div className="co3-menu" ref={box}>
      <button ref={button} type="button" aria-expanded={on} aria-controls="co3-menu" aria-label={on ? close : openLabel} onClick={() => setOn(!on)}>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
          <path d={on ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
        </svg>
      </button>
      <ul id="co3-menu" hidden={!on}>
        {links.map((l) => (
          <li key={l.href}>
            <a href={l.href} onClick={() => setOn(false)}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
