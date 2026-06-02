"use client";

import Container from "@/src/components/common/Container";
import Image from "next/image";
import { Play } from "lucide-react";

interface WhyServeSectionProps {
  title?: string;
  thumbnail?: string;
  videoUrl?: string;
}

export default function WhyServeSection({
  title,
  thumbnail,
  videoUrl
}: WhyServeSectionProps) {
  
  const handlePlayVideo = () => {
    if (videoUrl) {
      window.open(videoUrl, "_blank");
    }
  };

  return (
    <section className="bg-[#F7CCCC] py-10 md:py-25">
      <Container>
        <h2 className="text-center text-2xl md:text-4xl font-bold mb-8 md:mb-12 text-black">
          {title || "Why We Serve, Why It Matters"}
        </h2>

        <div className="relative rounded-2xl overflow-hidden shadow-2xl group">
          <Image
            src={thumbnail || "/images/whyserve.png"}
            alt={title || "Why We Serve"}
            width={1201}
            height={514}
            className="w-full h-auto rounded object-cover min-h-[146px] md:min-h-[514px] transition-transform duration-500 group-hover:scale-105"
            priority
          />

          <button 
            onClick={handlePlayVideo}
            className="absolute inset-0 flex items-center justify-center bg-black/10 hover:bg-black/20 transition-colors"
          >
            <div className="bg-[#FDC9CC]/50 rounded-full p-2 md:p-4 backdrop-blur-sm animate-pulse-slow">
              <div className="bg-[#E5868C] rounded-full p-2 md:p-3">
                <div className="bg-white rounded-full p-1">
                  <div className="bg-[#CA4D55] rounded-full p-3 md:p-5 flex items-center justify-center shadow-lg hover:bg-[#b03d44] transition-colors">
                    <Play className="text-white fill-white ml-1" size={24} />
                  </div>
                </div>
              </div>
            </div>
          </button>
        </div>
      </Container>
    </section>
  );
}