// import StandardTemplate from "@/src/modules/cms/templates/StandardTemplate";

// export default function TemplateResolver({ page }: any) {
//   return <StandardTemplate page={page} />;
// }
import StandardTemplate from "@/src/modules/cms/templates/StandardTemplate";

type PageType = {
  contentJson?: {
    template?: string;
  };
  [key: string]: string | number | boolean | object | undefined;
};

interface TemplateResolverProps {
  page: PageType;
}

export default function TemplateResolver({
  page,
}: any) {
  const template = page?.contentJson?.template || "standard";

  switch (template) {
    case "standard":
    default:
      return <StandardTemplate page={page} />;
  }
}