import Link from "next/link";
import type { Block } from "@/lib/markdown";
import type { Locale } from "@/lib/locale-path";

function withEnglish(text: string, locale: Locale) {
  if (locale !== "he") return text;
  return text.split(/([A-Za-z][A-Za-z0-9+./-]*)/g).map((part, i) =>
    /^[A-Za-z]/.test(part) ? <span className="en" key={i}>{part}</span> : part,
  );
}

function Inline({ text, locale }: { text: string; locale: Locale }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <b key={i}>{withEnglish(bold[1], locale)}</b>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2];
      const label = withEnglish(link[1], locale);
      return href.startsWith("/") ? <Link key={i} href={href}>{label}</Link> : <a key={i} href={href}>{label}</a>;
    }
    return <span key={i}>{withEnglish(part, locale)}</span>;
  });
}

export function MarkdownBody({ blocks, locale = "en" }: { blocks: Block[]; locale?: Locale }) {
  return (
    <div className="co3-prose">
      {blocks.map((block, i) => {
        if (block.type === "h2") return <h2 key={i}><Inline text={block.text} locale={locale} /></h2>;
        if (block.type === "h3") return <h3 key={i}><Inline text={block.text} locale={locale} /></h3>;
        if (block.type === "ul") return <ul key={i}>{block.items.map((item) => <li key={item}><Inline text={item} locale={locale} /></li>)}</ul>;
        if (block.type === "ol") return <ol key={i}>{block.items.map((item) => <li key={item}><Inline text={item} locale={locale} /></li>)}</ol>;
        if (block.type === "p") return <p key={i}><Inline text={block.text} locale={locale} /></p>;
        return null;
      })}
    </div>
  );
}
