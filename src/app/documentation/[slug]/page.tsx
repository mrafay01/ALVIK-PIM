import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { DocArticle } from "@/components/docs/DocArticle";
import { DOCS_HOME, DOC_PAGES, getDoc } from "@/lib/docs";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DOC_PAGES.slice(1).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const page = getDoc((await params).slug);
  return page ? { title: page.title, description: page.summary } : {};
}

export default async function DocumentationPage({ params }: Params) {
  const { slug } = await params;
  // The first page is served at /documentation itself.
  if (slug === DOC_PAGES[0].slug) redirect(DOCS_HOME);
  const page = getDoc(slug);
  if (!page) notFound();
  return <DocArticle page={page} />;
}
