import { getPage } from "@/src/lib/cms/getPage";
import TemplateResolver from "@/src/lib/cms/templateResolver";
import { notFound } from "next/navigation";

export default async function Home() {
  const page = await getPage("home");

  if (!page) {
    notFound();
  }

  return <TemplateResolver page={page} />;
}