"use client";

import Image from "next/image";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";
import { useGetBranding } from "@/src/hooks/branding.hooks";

interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage: string;
  mobileImage: string;
  className?: string;
}

export default function HeroBlock({
  title,
  subtitle,
  backgroundImage,
  mobileImage,
  className = "",
}: HeroProps) {
  console.log('==>bg', backgroundImage, 'mobile', mobileImage)
  const { data } = useGetBranding();
  const bgImage =
    getImageUrl(data?.backgroundImage);
  const desktopImg = getImageUrl(backgroundImage) || "/images/hero-bg.png";
  const mobileImg = getImageUrl(mobileImage) || desktopImg;
  console.log('==>desk', desktopImg, 'bh', backgroundImage)
  return (
    <section className="relative w-full h-[240px] md:h-[320px]  overflow-hidden">

      <Image
        src={desktopImg}
        alt="hero desktop"
        fill
        priority
        className="hidden md:block object-cover"
      />

      <Image
        src={mobileImg}
        alt="hero mobile"
        fill
        priority
        className="block md:hidden object-cover"
      />

      <div className="absolute inset-0 bg-black/20" />

      <div className="relative z-10 h-full flex items-center">
        <div
          className={`max-w-6xl mx-auto w-full px-4 sm:px-6 lg:px-8 ${className}`}
        >
          <div className="max-w-3xl">
            <h1 className="text-center md:text-left text-2xl md:text-5xl font-bold text-white drop-shadow-md">
              {title}
            </h1>

            {subtitle && (
              <p className="text-center md:text-left mt-4 text-sm md:text-xl text-white/95 font-medium drop-shadow-sm">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>

    </section>
  );
}