import Link from "next/link";
import { InnerHero, InnerPage } from "@/components/home3/inner-page";
import { getLocale } from "@/lib/locale";
import { getBlogPosts } from "@/lib/blog";
import { JsonLd, breadcrumbsJsonLd, buildMetadata } from "@/lib/seo";

const COPY = {
  en: {
    title: "Blog for coaches and course creators",
    description: "Plain-English articles on pricing a course, choosing tools, and running a coaching or course business.",
    h1: "Notes for <b>coaches and course creators</b>",
    sub: "Practical articles on pricing, tools and running the business behind the teaching.",
    latest: "Latest articles",
    home: "Home",
    blog: "Blog",
  },
  he: {
    title: "בלוג לבעלות קורסים, מאמנות ונותנות שירות",
    description: "מאמרים בעברית על תמחור קורס, בחירת כלים וניהול עסק של ידע ושירות.",
    h1: "מאמרים <b>לעסק של ידע ושירות</b>",
    sub: "על תמחור, על כלים, ועל היום־יום של מי שמוכרת ידע, ליווי או שירות.",
    latest: "מאמרים אחרונים",
    home: "בית",
    blog: "בלוג",
  },
} as const;

export async function generateMetadata() {
  const locale = await getLocale();
  const t = COPY[locale];
  return buildMetadata({
    title: t.title,
    description: t.description,
    path: "/blog",
    locale,
  });
}

export default async function BlogIndex() {
  const locale = await getLocale();
  const t = COPY[locale];
  const posts = getBlogPosts(locale);
  return (
    <InnerPage>
      <JsonLd data={breadcrumbsJsonLd([
        { name: t.home, path: "/" },
        { name: t.blog, path: "/blog" },
      ], locale)} />
      <InnerHero h1={t.h1} sub={t.sub} />
      <section className="co3-wrap co3-ipsec">
        <h2>{t.latest}</h2>
        <ul className="co3-ipcards">
          {posts.map((post) => (
            <li key={post.slug} className="co3-ipcard co3-one">
              <h3><Link href={`/${locale}/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.description}</p>
              <p className="co3-date">{post.date} · {post.author}</p>
            </li>
          ))}
        </ul>
      </section>
    </InnerPage>
  );
}
