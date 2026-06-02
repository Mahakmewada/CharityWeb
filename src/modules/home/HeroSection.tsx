"use client";

import Image from "next/image";
import DonationCard from "./DonationCard";
import StatsBar from "./StatsBar";
import Container from "@/src/components/common/Container";
import { useRouter } from "next/navigation";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";

// Interface define kar di taaki Typescript khush rahe
interface HeroSectionProps {
  title?: string;
  backgroundImage?: string;
  mobileImage?: string;
  cta1Text?: string;
  cta1Link?: string;
  cta2Text?: string;
  cta2Link?: string;
  stats?: string[];
  donationText?: string;
  mainBtnText?: string;
  mainBtnLink?: string;
}

export default function HeroSection({
  title,
  backgroundImage,
  mobileImage,
  cta2Text,
  cta2Link,
  stats,
  donationText,
  mainBtnText,
  mainBtnLink
}: HeroSectionProps) {
  const router = useRouter();
  return (
    <>
      <section className="relative w-full h-[790px]">
        {/* Desktop Image Dynamic */}
        <Image
          src={getImageUrl(backgroundImage) || "/images/hero-bg.png"}
          alt={title || "Hero Background"}
          fill
          className="object-cover hidden md:block"
          priority
        />

        {/* Mobile Image Dynamic */}
        <Image
          src={getImageUrl(mobileImage) || "/images/mobile-bg.png"}
          alt={title || "Mobile Background"}
          fill
          className="object-cover md:hidden"
          priority
        />

        <div className="absolute inset-0 bg-black/30" />

        <Container className="pt-10">
          <div className="relative z-10 max-w-7xl mx-auto px-6 h-full flex items-center">
            <div className="max-w-md text-white text-center md:text-left">
              {/* Dynamic Title */}
              <h1 className="text-2xl sm:text-2xl md:text-4xl text-center font-bold leading-tight mb-6">
                {title || "Bring clean and safe water to every person on the planet"}
              </h1>

              {/* Mobile Button Dynamic */}
              <button
                onClick={() => router.push(cta2Link || '/book-appointment')}
                className="md:hidden bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold"
              >
                {cta2Text || "Book Appointment"}
              </button>

              <div className="hidden md:block">
                <DonationCard
                  text={donationText} 
                  mainBtnText={mainBtnText}  
                  mainBtnLink={mainBtnLink}  
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <StatsBar stats={stats} />
    </>
  );
}