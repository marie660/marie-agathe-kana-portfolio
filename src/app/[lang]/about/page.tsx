import { About } from "@/components/About";
import { Leadership } from "@/components/Leadership";
import { loadContent, pageMetadata } from "../page-helpers";

export function generateMetadata({ params }: PageProps<"/[lang]/about">) {
  return pageMetadata(params, "about");
}

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  const content = await loadContent(params);
  return (
    <div className="pt-16">
      <About content={content} />
      <Leadership content={content} />
    </div>
  );
}
