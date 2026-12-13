import { Education } from "@/components/Education";
import { loadContent, pageMetadata } from "../page-helpers";

export function generateMetadata({ params }: PageProps<"/[lang]/education">) {
  return pageMetadata(params, "education");
}

export default async function Page({ params }: PageProps<"/[lang]/education">) {
  const content = await loadContent(params);
  return (
    <div className="pt-16">
      <Education content={content} />
    </div>
  );
}
