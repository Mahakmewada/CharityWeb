
import { getPage } from "@/src/lib/cms/getPage";
import TemplateResolver from "@/src/lib/cms/templateResolver";
import { notFound } from "next/navigation";


interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const page = await getPage(slug);

  if (!page) {
    notFound();
  }

  return <TemplateResolver page={page} />;
}