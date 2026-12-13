import { Experience } from "@/components/Experience";
import { loadContent, pageMetadata } from "../page-helpers";

export function generateMetadata({ params }: PageProps<"/[lang]/experience">) {
  return pageMetadata(params, "experience");
}

export default async function Page({ params }: PageProps<"/[lang]/experience">) {
  const content = await loadContent(params);
  return (
    <div className="pt-16">
      <Experience content={content} />
    </div>
  );
}
