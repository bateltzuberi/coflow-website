import type { CSSProperties, ReactNode } from "react";

import type { Home3Copy } from "@/lib/home3-copy";

// The small drawn pictures on the /how-it-works cards, one per card kind.
// Colours are the page's tokens (app/home3.css), never hex.
const BLUE = "var(--co3-blue)";
const YEL = "var(--co3-tone-f7e2a0)";
const SOFT = "var(--co3-blue-tint)";
const GRN = "var(--co3-tone-cfe3d5)";
const LINE = "var(--co3-tone-e6dccb)";
const COCOA = "var(--co3-cocoa)";

const Box = ({ children }: { children: ReactNode }) => (
  <div className="co3-pic" aria-hidden="true">
    {children}
  </div>
);
const Lab = ({ children, s = 13, w = 600 }: { children: ReactNode; s?: number; w?: number }) => (
  <b style={{ fontSize: s, fontWeight: w, color: COCOA }}>{children}</b>
);
const Bar = ({ w, h = 10, c = LINE }: { w: number; h?: number; c?: string }) => (
  <i style={{ display: "block", width: `${w}%`, height: h, borderRadius: 6, background: c }} />
);
const Node = ({ children, on }: { children: ReactNode; on?: boolean }) => (
  <span className="co3-node" style={on ? { borderColor: BLUE, color: BLUE } : undefined}>
    {children}
  </span>
);
const tag = (bg: string, extra?: CSSProperties): CSSProperties => ({ background: bg, ...extra });

export function HowPic({ kind, p }: { kind: string; p: Home3Copy["pic"] }) {
  switch (kind) {
    case "pay":
      return (
        <Box>
          <div className="co3-card co3-c">
            <Lab s={14}>{p.course}</Lab>
            <div style={{ fontSize: 30, fontWeight: 600, lineHeight: 1 }}>{p.price}</div>
            <span className="co3-btn" style={tag(YEL)}>
              {p.buy}
            </span>
          </div>
          <span className="co3-tag" style={tag(GRN)}>
            ✓ {p.paid}
          </span>
        </Box>
      );
    case "course":
      return (
        <Box>
          <div className="co3-card">
            <Lab>{p.course}</Lab>
            {[80, 64, 72].map((w, i) => (
              <div key={w} className="co3-ln">
                <span className="co3-dot" style={{ background: i === 0 ? BLUE : LINE }} />
                <Bar w={w} h={9} />
              </div>
            ))}
            <div style={{ height: 8, borderRadius: 9, background: "var(--co3-oat-2)" }}>
              <i style={{ display: "block", height: "100%", width: "62%", borderRadius: 9, background: BLUE }} />
            </div>
          </div>
        </Box>
      );
    case "club":
      return (
        <Box>
          <div style={{ display: "flex", gap: 8 }}>
            {[
              ["var(--co3-tone-f3d9d3)", "var(--co3-tone-d79db8)"],
              ["var(--co3-butter)", "var(--co3-tone-ead8a8)"],
              [SOFT, "var(--co3-tone-8f9bff)"],
            ].map(([a, b]) => (
              <div key={a} style={{ flex: 1, height: 64, borderRadius: 12, background: `linear-gradient(150deg,${a},${b})` }} />
            ))}
          </div>
          <div className="co3-card co3-row">
            <Lab s={12.5} w={500}>
              {p.live}
            </Lab>
            <span className="co3-tag" style={tag(SOFT, { color: BLUE })}>
              {p.members}
            </span>
          </div>
        </Box>
      );
    case "book":
      return (
        <Box>
          <Lab>{p.call}</Lab>
          <div style={{ display: "flex", gap: 6 }}>
            {[0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                style={{ flex: 1, height: 34, borderRadius: 9, ...(i === 2 ? { background: BLUE } : { background: "var(--co3-white)", border: "1px solid var(--co3-line)" }) }}
              />
            ))}
          </div>
          <div className="co3-card co3-row">
            <Lab s={12.5} w={500}>
              14:00
            </Lab>
            <span className="co3-tag" style={tag(GRN)}>
              ✓ {p.booked}
            </span>
          </div>
        </Box>
      );
    case "land":
      return (
        <Box>
          <div className="co3-card co3-c" style={{ gap: 9 }}>
            <Bar w={70} h={12} c={COCOA} />
            <Bar w={50} h={8} />
            <Bar w={42} h={8} />
            <span className="co3-btn" style={tag(YEL)}>
              {p.gift}
            </span>
          </div>
        </Box>
      );
    case "forms":
      return (
        <Box>
          <div className="co3-card">
            <Lab>{p.need}</Lab>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {p.chips.map((x, i) => (
                <span
                  key={x}
                  className="co3-tag"
                  style={{ padding: "6px 14px", ...(i === 0 ? { background: BLUE, color: "var(--co3-white)" } : { background: "var(--co3-white)", border: "1px solid var(--co3-line)" }) }}
                >
                  {x}
                </span>
              ))}
            </div>
          </div>
        </Box>
      );
    case "auto":
    case "trig": {
      const steps = kind === "auto" ? p.flow : p.trig;
      return (
        <Box>
          <div className="co3-flow">
            <Node on>{steps[0]}</Node>
            <i />
            <Node>{steps[1]}</Node>
            <i />
            <Node>{steps[2]}</Node>
          </div>
        </Box>
      );
    }
    case "crm":
      return (
        <Box>
          <Lab>{p.contacts}</Lab>
          <div style={{ display: "flex", gap: 8 }}>
            {[3, 2, 1].map((n, c) => (
              <div key={c} style={{ flex: 1, display: "flex", flexDirection: "column", gap: 6 }}>
                {Array.from({ length: n }, (_, k) => {
                  const on = c === 0 && k === 0;
                  return <i key={k} style={{ display: "block", height: 26, borderRadius: 8, background: on ? BLUE : "var(--co3-white)", border: `1px solid ${on ? BLUE : "var(--co3-line)"}` }} />;
                })}
              </div>
            ))}
          </div>
        </Box>
      );
    case "mail":
      return (
        <Box>
          <div className="co3-card">
            <Lab>{p.guide}</Lab>
            <Bar w={92} h={8} />
            <Bar w={76} h={8} />
            <Bar w={58} h={8} />
          </div>
          <span className="co3-tag" style={tag(GRN)}>
            ✓ {p.sent}
          </span>
        </Box>
      );
    case "content":
      return (
        <Box>
          {p.days.map((d, i) => (
            <div key={d} style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <span style={{ width: 22, fontSize: 12, color: "var(--co3-cocoa-soft)" }}>{d}</span>
              <i style={{ flex: 1, display: "block", height: 24, borderRadius: 8, background: ["var(--co3-tone-f3d9d3)", SOFT, "var(--co3-butter)"][i] }} />
            </div>
          ))}
        </Box>
      );
    case "blog":
      return (
        <Box>
          <div style={{ display: "flex", gap: 8, justifyContent: "center" }}>
            {[0, 1, 2].map((k) => (
              <div key={k} className="co3-card" style={{ width: "28%", height: 104, padding: 10, gap: 6, boxSizing: "border-box", ...(k === 0 ? { borderColor: BLUE } : {}) }}>
                <Bar w={80} h={8} c={k === 0 ? COCOA : LINE} />
                <Bar w={60} h={6} />
                <Bar w={70} h={6} />
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 5, justifyContent: "center" }}>
            {[0, 1, 2].map((k) => (
              <i key={k} style={{ display: "block", width: 6, height: 6, borderRadius: "50%", background: k === 0 ? BLUE : "var(--co3-tone-d8c9b1)" }} />
            ))}
          </div>
        </Box>
      );
    case "ins":
      return (
        <Box>
          <Lab>{p.month}</Lab>
          <div style={{ flex: 1, display: "flex", gap: 7, minHeight: 84 }}>
            {[30, 45, 40, 60, 55, 88].map((h, i) => (
              <i key={i} style={{ flex: 1, alignSelf: "flex-end", borderRadius: "6px 6px 0 0", background: i === 5 ? BLUE : SOFT, height: `${h}%` }} />
            ))}
          </div>
        </Box>
      );
    default:
      return null;
  }
}
