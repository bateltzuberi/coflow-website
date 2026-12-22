import { Fragment, type ReactNode } from "react";

// Draws a copy string from lib/home3-copy.ts. The copy may hold <b>, <em> and
// <br>, nothing else, so this is a tiny parser rather than raw HTML. In Hebrew,
// a Latin word (CRM, Freelancer) is set in a lang="en" span, as the design guide
// asks, so it takes the English font.
export function Rich({ text, locale }: { text: string; locale: "he" | "en" }): ReactNode {
  const parts = text.split(/(<b>.*?<\/b>|<em>.*?<\/em>|<br\s*\/?>)/);
  return parts.map((p, i) => {
    if (/^<br/.test(p)) return <br key={i} />;
    const b = p.match(/^<b>(.*)<\/b>$/);
    if (b) return <b key={i}>{latin(b[1], locale)}</b>;
    const em = p.match(/^<em>(.*)<\/em>$/);
    if (em) return <em key={i}>{latin(em[1], locale)}</em>;
    return <Fragment key={i}>{latin(p, locale)}</Fragment>;
  });
}

function latin(text: string, locale: "he" | "en"): ReactNode {
  if (locale === "en") return text;
  return text.split(/([A-Za-z][A-Za-z0-9-]*(?:\s+[A-Za-z][A-Za-z0-9-]*)*)/).map((part, i) =>
    i % 2 === 0 ? part : (
      <span key={i} lang="en" className="en">
        {part}
      </span>
    ),
  );
}
