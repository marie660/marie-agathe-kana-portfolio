import { Projects } from "@/components/Projects";
import { loadContent, pageMetadata } from "../page-helpers";

export function generateMetadata({ params }: PageProps<"/[lang]/projects">) {
  return pageMetadata(params, "projects");
}

export default async function Page({ params }: PageProps<"/[lang]/projects">) {
  const content = await loadContent(params);
  return (
    <div className="pt-16">
      <Projects content={content} />
    </div>
  );
}
