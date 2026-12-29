import Link from "next/link";
import type { Block } from "@/lib/markdown";

function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).filter(Boolean);
  return parts.map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <b key={i}>{bold[1]}</b>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) {
      const href = link[2];
      return href.startsWith("/") ? <Link key={i} href={href}>{link[1]}</Link> : <a key={i} href={href}>{link[1]}</a>;
    }
    return <span key={i}>{part}</span>;
  });
}

export function MarkdownBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="co3-prose">
      {blocks.map((block, i) => {
        if (block.type === "h2") return <h2 key={i}><Inline text={block.text} /></h2>;
        if (block.type === "h3") return <h3 key={i}><Inline text={block.text} /></h3>;
        if (block.type === "ul") return <ul key={i}>{block.items.map((item) => <li key={item}><Inline text={item} /></li>)}</ul>;
        if (block.type === "ol") return <ol key={i}>{block.items.map((item) => <li key={item}><Inline text={item} /></li>)}</ol>;
        if (block.type === "p") return <p key={i}><Inline text={block.text} /></p>;
        return null;
      })}
    </div>
  );
}
