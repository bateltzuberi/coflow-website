"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import type { Clip } from "@/lib/tour";

type Words = { play: string; stop: string };
type Chapter = { name: string; at: number };

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

/**
 * A silent product video that plays while it is on screen, with one play/pause
 * button, and chapters under it when it has them. With reduced motion it waits
 * for a click. If the file can't be loaded, the still stays and the buttons go.
 */
export function ClipPlayer({ clip, label, words, chapters }: { clip: Clip; label: string; words: Words; chapters?: Chapter[] }) {
  const video = useRef<HTMLVideoElement>(null);
  const list = useRef<HTMLDivElement>(null);
  /** She stopped it (or asked for less motion): scrolling back must not start it. */
  const held = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [broken, setBroken] = useState(false);

  const draw = useCallback(() => {
    const v = video.current;
    if (!v || !chapters) return;
    list.current?.querySelectorAll("button").forEach((b, i) => {
      const from = chapters[i].at;
      const to = chapters[i + 1]?.at ?? clip.end;
      const on = v.currentTime >= from - 0.02 && v.currentTime < to - 0.02;
      b.setAttribute("aria-current", String(on));
      b.querySelector("u")!.style.width = `${on ? ((v.currentTime - from) / (to - from)) * 100 : 0}%`;
    });
  }, [chapters, clip.end]);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // The section can be on screen and still hidden, under the panel that slid over it (motion-root).
    const panel = v.closest<HTMLElement>("section");
    let seen = false;
    const run = () => {
      if (!seen || panel?.dataset.covered === "1") v.pause();
      else if (!held.current) v.play().catch(() => {});
    };
    const io = new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        run();
      },
      { threshold: 0.4 },
    );
    io.observe(v);
    panel?.addEventListener("co3-cover", run);
    draw();
    return () => {
      io.disconnect();
      panel?.removeEventListener("co3-cover", run);
    };
  }, [draw]);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const step = () => {
      const v = video.current;
      if (v && v.currentTime >= clip.end) v.currentTime = 0;
      draw();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [playing, draw, clip.end]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };
  const jump = (at: number) => {
    const v = video.current;
    if (!v) return;
    v.currentTime = at + 0.03;
    held.current = false;
    v.play().catch(() => {});
  };

  return (
    <div className={chapters ? "co3-clip" : "co3-clip co3-solo"}>
      <div className="co3-screen">
        <video
          ref={(v) => {
            video.current = v;
            // It may have failed before React was here to hear it.
            if (v?.error) setBroken(true);
          }}
          src={clip.src}
          poster={clip.poster}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={label}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onSeeked={draw}
          onError={() => setBroken(true)}
          onClick={toggle}
        />
        {!broken && (
          <button type="button" className="co3-vp" aria-label={playing ? words.stop : words.play} onClick={toggle}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d={playing ? "M6 5h4v14H6zM14 5h4v14h-4z" : "M8 5v14l11-7z"} />
            </svg>
          </button>
        )}
      </div>
      {chapters && !broken && (
        <div className="co3-chs" ref={list}>
          {chapters.map((c, i) => (
            <button key={c.at} type="button" onClick={() => jump(c.at)}>
              <i>
                <u />
              </i>
              <b>{c.name}</b>
              <small>{mmss((chapters[i + 1]?.at ?? clip.end) - c.at)}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
