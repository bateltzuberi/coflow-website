"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// The page root of the home page and /how-it-works, with the approved mockup's
// scroll motion (Batel, 2026-12-21). Nothing here holds the scroll:
//   - sections rise in once (.co3-rv / .co3-rvs get .co3-in), except on a page
//     with a deck, where they are already in place when the panel arrives;
//   - "three steps" runs on its own clock while on screen: 1, 2, 3, again;
//   - the examples strip moves with the scroll;
//   - on the home page (.co3-deck) and /how-it-works (.co3-stack), with motion
//     on, each section is a sticky panel the next one slides over. On a laptop a
//     panel fills the screen; on a phone (.co3-pinm) it keeps its own height;
//   - the back-to-top arrow shows past the hero (on a phone, only while
//     scrolling up) and in-page links scroll smoothly.
// Reduced motion: none of it; the CSS shows every section plainly.
export function MotionRoot({ className, style, lang, dir, children }: { className: string; style?: CSSProperties; lang: string; dir: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const q = (s: string) => root.querySelector<HTMLElement>(s);
    const qa = (s: string) => Array.from(root.querySelectorAll<HTMLElement>(s));
    const clamp = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");

    const jump = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href^='#']");
      if (!a) return;
      const id = (a.getAttribute("href") || "").slice(1);
      const el = id === "top" ? root : id ? root.querySelector<HTMLElement>(`#${CSS.escape(id)}`) : null;
      if (!el) return;
      e.preventDefault();
      if (id === "top") window.scrollTo({ top: 0, behavior: rm.matches ? "auto" : "smooth" });
      else el.scrollIntoView({ behavior: rm.matches ? "auto" : "smooth", block: "start" });
    };
    root.addEventListener("click", jump);

    let on = false;
    let raf = 0;
    let io: IntersectionObserver | null = null;
    let tick = 0;
    let step = 0;
    let lastY = 0;
    let vh0 = 0;
    let vw0 = 0;
    const how = q(".co3-how");
    const stage = q(".co3-stage");
    const list = q(".co3-ct .co3-list");
    const gal = q(".co3-gal");
    const reveal = qa(".co3-rv,.co3-rvs");
    const deck = qa(".co3-deck > section, .co3-stack > .co3-hs");
    const top = q(".co3-totop");
    const view = () => ({ top: 0, bottom: window.innerHeight, h: window.innerHeight });

    const topState = () => {
      if (!top) return;
      const y = window.scrollY;
      // one screen down. Not the bottom of the hero: it is sticky, so that moves along with the scroll.
      const past = y > window.innerHeight * 0.8;
      // On a narrow screen it shows only while scrolling back up, so it never sits on what she is reading.
      const narrow = root.clientWidth < 700;
      const upward = y < lastY - 2;
      const show = past && (!narrow || upward || (top.classList.contains("co3-on") && y <= lastY));
      top.classList.toggle("co3-on", show);
      lastY = y;
    };

    const update = () => {
      raf = 0;
      topState();
      if (!on) return;
      const v = view();
      const vh = v.h || 1;
      reveal.forEach((el) => {
        if (el.classList.contains("co3-in")) return;
        const r = el.getBoundingClientRect();
        if (r.top < v.bottom - vh * 0.1 && r.bottom > v.top) el.classList.add("co3-in");
      });
      if (list && !list.classList.contains("co3-in")) {
        const r = list.getBoundingClientRect();
        if (r.top < v.bottom - vh * 0.3) list.classList.add("co3-in");
      }
      if (how) {
        // the steps run on their own clock once the section is in view (1, 2, 3, then again), so scrolling is never held
        const r = (stage || how).getBoundingClientRect();
        const seen = r.top < v.bottom - vh * 0.15 && r.bottom > v.top + vh * 0.1;
        if (seen && !tick) {
          const go = () => {
            step = (step % 3) + 1;
            how.setAttribute("data-s", String(step));
          };
          go();
          tick = window.setInterval(go, 2500);
        } else if (!seen && tick) {
          clearInterval(tick);
          tick = 0;
        }
      }
      if (deck.length && root.classList.contains("co3-pin")) {
        // each panel darkens a little as the next one slides up over it
        deck.forEach((sec, i) => {
          const nx = deck[i + 1];
          const p = nx ? clamp(1 - nx.getBoundingClientRect().top / (vh * 0.5)) : 0;
          sec.style.setProperty("--cv", p.toFixed(4));
          // a video under the next panel stops playing (clip-player)
          const covered = p === 1 ? "1" : "0";
          if (sec.dataset.covered !== covered) {
            sec.dataset.covered = covered;
            sec.dispatchEvent(new Event("co3-cover"));
          }
        });
      }
      if (gal) {
        const r = gal.getBoundingClientRect();
        gal.style.setProperty("--gp", clamp((v.bottom - r.top) / (vh + r.height)).toFixed(4));
      }
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const setup = () => {
      on = !rm.matches;
      root.classList.toggle("co3-jsm", on);
      if (on && deck.length) {
        root.classList.add("co3-still");
        reveal.concat(list ? [list] : []).forEach((el) => el.classList.add("co3-in"));
      }
      // On a phone the address bar comes and goes while scrolling and changes the
      // height; the panels keep the first one, or they would jump mid-scroll.
      const phone = root.clientWidth <= 900;
      if (!phone || root.clientWidth !== vw0) vh0 = window.innerHeight;
      vw0 = root.clientWidth;
      const vh = vh0;
      root.style.setProperty("--vh", `${Math.round(vh)}px`);
      const pin = on && vh > 480;
      root.classList.toggle("co3-pin", pin);
      root.classList.toggle("co3-pinm", pin && phone);
      // a panel sticks once its bottom reaches the middle of the screen, so all of it has been seen by then
      deck.forEach((sec) => {
        sec.style.top = pin ? `${Math.round(vh * 0.5 - sec.offsetHeight)}px` : "";
        if (!pin) {
          sec.style.removeProperty("--cv");
          delete sec.dataset.covered;
        }
      });
      if (!on) {
        reveal.concat(list ? [list] : []).forEach((el) => el.classList.remove("co3-in"));
        how?.removeAttribute("data-s");
        if (tick) clearInterval(tick);
        tick = 0;
        step = 0;
      }
      io?.disconnect();
      io = null;
      if (on && "IntersectionObserver" in window) {
        io = new IntersectionObserver(kick, { threshold: [0, 0.15, 0.5] });
        reveal.concat([list, how, stage].filter((x): x is HTMLElement => !!x)).forEach((el) => io!.observe(el));
      }
      kick();
    };

    let rt = 0;
    const resize = () => {
      clearTimeout(rt);
      rt = window.setTimeout(setup, 150);
    };
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", resize);
    rm.addEventListener("change", setup);
    const ro = new ResizeObserver(resize);
    ro.observe(root);
    setup();

    return () => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", resize);
      rm.removeEventListener("change", setup);
      root.removeEventListener("click", jump);
      io?.disconnect();
      ro.disconnect();
      if (tick) clearInterval(tick);
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(rt);
    };
  }, []);

  return (
    <div ref={ref} className={className} style={style} lang={lang} dir={dir}>
      {children}
    </div>
  );
}
