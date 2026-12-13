import { Skills } from "@/components/Skills";
import { loadContent, pageMetadata } from "../page-helpers";

export function generateMetadata({ params }: PageProps<"/[lang]/skills">) {
  return pageMetadata(params, "skills");
}

export default async function Page({ params }: PageProps<"/[lang]/skills">) {
  const content = await loadContent(params);
  return (
    <div className="pt-16">
      <Skills content={content} />
    </div>
  );
}
