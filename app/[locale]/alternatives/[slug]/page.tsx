import { notFound } from "next/navigation";
import { CompareLandingPage } from "@/components/compare-landing-page";
import { getCompareLanding } from "@/lib/compare-landing";
import { getLocale } from "@/lib/locale";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const page = getCompareLanding(`/alternatives/${slug}`);
  if (locale !== "en" || !page) return { robots: { index: false, follow: false } };
  return buildMetadata({ title: page.title, description: page.description, path: page.path, locale: "en", englishOnly: true });
}

export default async function AlternativesPage({ params }: Props) {
  const { slug } = await params;
  const locale = await getLocale();
  const page = getCompareLanding(`/alternatives/${slug}`);
  if (locale !== "en" || !page) notFound();
  return <CompareLandingPage page={page} />;
}
