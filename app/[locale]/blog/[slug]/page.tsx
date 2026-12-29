import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/home3/inner-page";
import { MarkdownBody } from "@/components/markdown-body";
import { getBlogPost } from "@/lib/blog";
import { getLocale } from "@/lib/locale";
import { JsonLd, blogPostingJsonLd, breadcrumbsJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getBlogPost(slug);
  if (locale !== "en" || !post) return { robots: { index: false, follow: false } };
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    locale: "en",
    englishOnly: true,
    ogType: "article",
  });
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getBlogPost(slug);
  if (locale !== "en" || !post) notFound();
  return (
    <InnerPage>
      <JsonLd data={blogPostingJsonLd({ title: post.title, description: post.description, path: `/blog/${post.slug}`, date: post.date, author: post.author })} />
      <JsonLd data={breadcrumbsJsonLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ], "en")} />
      <article className="co3-wrap co3-doc">
        <Link className="co3-eye" href="/en/blog">Blog</Link>
        <h1>{post.title}</h1>
        <p className="co3-lede">{post.description}</p>
        <p className="co3-date">{post.date} · {post.author}</p>
        <MarkdownBody blocks={post.blocks} />
      </article>
    </InnerPage>
  );
}
