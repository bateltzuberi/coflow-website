import Link from "next/link";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/home3/inner-page";
import { MarkdownBody } from "@/components/markdown-body";
import { blogTranslationPath, getBlogPost } from "@/lib/blog";
import { getLocale } from "@/lib/locale";
import { JsonLd, blogPostingJsonLd, breadcrumbsJsonLd, buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getBlogPost(locale, slug);
  if (!post) return { robots: { index: false, follow: false } };
  const translation = blogTranslationPath(post);
  return buildMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    locale,
    ogType: "article",
    singleLanguage: !translation,
    pair: translation
      ? locale === "he"
        ? { he: `/he/blog/${post.slug}`, en: translation }
        : { he: translation, en: `/en/blog/${post.slug}` }
      : undefined,
  });
}

export default async function BlogArticle({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const post = getBlogPost(locale, slug);
  if (!post) notFound();
  const home = locale === "he" ? "בית" : "Home";
  const blog = locale === "he" ? "בלוג" : "Blog";
  return (
    <InnerPage>
      <JsonLd data={blogPostingJsonLd({ title: post.title, description: post.description, path: `/blog/${post.slug}`, date: post.date, author: post.author, locale })} />
      <JsonLd data={breadcrumbsJsonLd([
        { name: home, path: "/" },
        { name: blog, path: "/blog" },
        { name: post.title, path: `/blog/${post.slug}` },
      ], locale)} />
      <article className="co3-wrap co3-doc">
        <Link className="co3-eye" href={`/${locale}/blog`}>{blog}</Link>
        <h1>{post.title}</h1>
        <p className="co3-lede">{post.description}</p>
        <p className="co3-date">{post.date} · {post.author}</p>
        <MarkdownBody blocks={post.blocks} locale={locale} />
      </article>
    </InnerPage>
  );
}
