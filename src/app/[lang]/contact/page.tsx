import { Contact } from "@/components/Contact";
import { loadContent, pageMetadata } from "../page-helpers";

export function generateMetadata({ params }: PageProps<"/[lang]/contact">) {
  return pageMetadata(params, "contact");
}

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  const content = await loadContent(params);
  return (
    <div className="pt-16">
      <Contact content={content} />
    </div>
  );
}
