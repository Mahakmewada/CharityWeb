"use client";

import Container from "@/src/components/common/Container";

interface ContentBlockProps {
  body?: string;
}

export default function ContentBlock({
  body = "<p>No content available.</p>",
}: ContentBlockProps) {
  return (
    <section className="py-10 md:py-14">
      <Container>
        <div className="mx-auto max-w-4xl">
          <div
            className="rich-text-content text-gray-800"
            dangerouslySetInnerHTML={{ __html: body }}
          />
        </div>
      </Container>
    </section>
  );
}