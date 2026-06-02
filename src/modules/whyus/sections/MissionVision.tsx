"use client";

import Container from "@/src/components/common/Container";
import Image from "next/image";

interface MissionVisionProps {
  missionTitle?: string;
  missionSubtitle?: string;
  missionDescription?: string;
  visionTitle?: string;
  visionDescription?: string;
  visionIcon?: string;
  missionBgColor?: string;
  visionBgColor?: string;
}

export default function MissionVision({
  missionTitle,
  missionSubtitle,
  missionDescription,
  visionTitle,
  visionDescription,
  visionIcon,
  missionBgColor,
  visionBgColor,
}: MissionVisionProps) {
  return (
    <section className="bg-white py-10 md:py-24 overflow-hidden">
      <Container>
        <div className="relative flex flex-col md:block">
          
          {/* Mission Box */}
          <div
            className="
              mission-shape
              rounded-2xl
              p-6 sm:p-8 md:p-12
              relative
              z-20
              w-full
              md:w-[65%]
              shadow-md
            "
            style={{ backgroundColor: missionBgColor || "#F7CCCC" }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-5 text-black">
              {missionTitle || "Our Mission & Vision"}
            </h2>

            <p className="text-lg md:text-2xl font-semibold mb-4 text-black opacity-90">
              {missionSubtitle || "At VPeters Initiative,"}
            </p>

            <div className="text-base md:text-lg leading-relaxed max-w-xl text-black/80">
              {missionDescription || (
                "Our mission is to support our community by providing essential services that promote education, well-being, and self-sufficiency."
              )}
            </div>
          </div>

          {/* Vision Box */}
          <div
            className="
              rounded-2xl
              shadow-xl
              p-6 sm:p-8 md:p-10
              w-full
              md:w-[60%]
              mt-[-30px] 
              md:mt-0
              relative
              z-10
              md:absolute
              md:right-0
              md:top-1/2
              md:-translate-y-1/2
              md:pl-48
              lg:pl-60
              transition-all
            "
            style={{ backgroundColor: visionBgColor || "#F6F6F6" }}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
                {visionTitle || "Our Vision"}
              </h3>

              <Image
                src={visionIcon || "/images/vision.png"}
                alt="Vision Icon"
                width={54}
                height={54}
                className="w-10 h-10 md:w-[54px] md:h-[54px] object-contain"
              />
            </div>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              {visionDescription || (
                "Our vision is a community where every individual has the opportunity to thrive and build brighter futures."
              )}
            </p>
          </div>

        </div>
      </Container>
    </section>
  );
}