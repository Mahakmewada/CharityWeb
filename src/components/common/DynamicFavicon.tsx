"use client";

import { useEffect } from "react";
import { useGetBranding } from "@/src/hooks/branding.hooks";

export default function DynamicFavicon() {
  const { data } = useGetBranding();

  useEffect(() => {
    if (!data?.favicon) return;

    const faviconUrl = `${process.env.NEXT_PUBLIC_IMAGE_BASE_URL}${data.favicon}`;

    let link =
      document.querySelector("link[rel='icon']") as HTMLLinkElement | null;

    if (!link) {
      link = document.createElement("link");
      link.rel = "icon";
      document.head.appendChild(link);
    }

    link.href = faviconUrl;
  }, [data]);

  return null;
}