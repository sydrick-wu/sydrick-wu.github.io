import { notFound } from "next/navigation";
import { studies, studyPath } from "../catalog";

// Keep previously shared links working on static GitHub Pages.
export const dynamicParams = false;
export const metadata = { robots: { index: false } };

export function generateStaticParams() {
  return studies.flatMap(({ id }) => [{ slug: id }, { slug: id + "-zh" }]);
}

export default async function Study({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = studies.find(({ id }) => slug === id || slug === id + "-zh");
  if (!study) notFound();
  const zh = slug.endsWith("-zh");
  const href = studyPath(study);
  return (
    <main lang={zh ? "zh-CN" : "en"}>
      <meta httpEquiv="refresh" content={`0;url=${href}`} />
      <a href={href}>{zh ? study.zh.title : study.en.title} (PDF)</a>
    </main>
  );
}
