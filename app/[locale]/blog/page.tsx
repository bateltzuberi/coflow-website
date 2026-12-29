import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerHero, InnerPage } from "@/components/home3/inner-page";
import { getLocale } from "@/lib/locale";
import { getBlogPosts } from "@/lib/blog";
import { JsonLd, breadcrumbsJsonLd, buildMetadata } from "@/lib/seo";

export async function generateMetadata() {
  const locale = await getLocale();
  if (locale !== "en") return { robots: { index: false, follow: false } };
  return buildMetadata({
    title: "Blog for coaches and course creators",
    description: "Plain-English articles on pricing a course, choosing tools, and running a coaching or course business.",
    path: "/blog",
    locale: "en",
    englishOnly: true,
  });
}

export default async function BlogIndex() {
  const locale = await getLocale();
  if (locale !== "en") notFound();
  const posts = getBlogPosts();
  return (
    <InnerPage>
      <JsonLd data={breadcrumbsJsonLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ], "en")} />
      <InnerHero h1="Notes for <b>coaches and course creators</b>" sub="Practical articles on pricing, tools and running the business behind the teaching." />
      <section className="co3-wrap co3-ipsec">
        <h2>Latest articles</h2>
        <ul className="co3-ipcards">
          {posts.map((post) => (
            <li key={post.slug} className="co3-ipcard co3-one">
              <h3><Link href={`/en/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.description}</p>
              <p className="co3-date">{post.date} · {post.author}</p>
            </li>
          ))}
        </ul>
      </section>
    </InnerPage>
  );
}
