import { FeaturedProjects } from "@/components/FeaturedProjects";
import { Hero } from "@/components/Hero";
import { HomeStructuredData } from "@/components/StructuredData";
import { loadContent } from "./page-helpers";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const content = await loadContent(params);
  return (
    <>
      <HomeStructuredData content={content} />
      <Hero content={content} />
      <FeaturedProjects content={content} />
    </>
  );
}
