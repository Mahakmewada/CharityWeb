// import SectionRenderer from "@/src/lib/cms/sectionRenderer";

import SectionRenderer from "@/src/lib/cms/sectionRenderer";

// export default function StandardTemplate({ page }: any) {
//   return (
//     <main>
//       <SectionRenderer sections={page?.sections} />
//     </main>
//   );
// }
// import SectionRenderer from "@/src/modules/cms/SectionRenderer";

interface StandardTemplateProps {
  page: {
    title?: string;
    contentJson?: {
      sections?: any[];
    };
  };
}

export default function StandardTemplate({
  page,
}: any) {
  return (
    <main>
      <SectionRenderer sections={page?.contentJson?.sections || []} />
    </main>
  );
}  