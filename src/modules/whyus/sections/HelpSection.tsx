'use client';

import Container from "@/src/components/common/Container";
import Image from "next/image";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";

interface HelpCard {
  image: string;
  title: string;
  subtitle: string;
  button: string;
}

interface HelpSectionProps {
  mainTitle?: string;
  volunteerIcon?: string;
  volunteerText?: string;
  donateIcon?: string;
  donateText?: string;
  cards?: HelpCard[];
}

export default function HelpSection({
  mainTitle,
  volunteerIcon,
  volunteerText,
  donateIcon,
  donateText,
  cards = []
}: HelpSectionProps) {

  return (
    <section className="py-12 md:py-20 bg-white">
      <Container>
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-8 md:mb-10 text-black">
              {mainTitle || "How You Can Help"}
            </h2>

            <div className="flex items-start gap-4 mb-8 group">
              <div className="shrink-0 bg-pink-50 p-2 rounded-lg group-hover:bg-pink-100 transition-colors">
                <Image
                  src= "/images/volunteer.png"
                  alt="volunteer"
                  width={60}
                  height={60}
                  className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] object-contain"
                />
              </div>
              <p className="text-text text-sm sm:text-base leading-relaxed">
                <span className="font-bold text-black block mb-1">Volunteers+</span>
                {volunteerText || "Theme alla getters, scoopsen for educed srokancy premity entamerkat approach."}
              </p>
            </div>

            <div className="flex items-start gap-4 group">
              <div className="shrink-0 bg-pink-50 p-2 rounded-lg group-hover:bg-pink-100 transition-colors">
                <Image
                  src="/images/donate2.png"
                  alt="donate"
                  width={60}
                  height={60}
                  className="w-[40px] h-[40px] md:w-[60px] md:h-[60px] object-contain"
                />
              </div>
              <p className="text-text text-sm sm:text-base leading-relaxed">
                <span className="font-bold text-black block mb-1">Donate</span>
                {donateText || "Our activities ports with motions, and community, ceveturvenets, one the foundations of our nase."}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {cards.map((card, index) => (
              <div
                key={index}
                className="h-full rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col border border-gray-100"
              >
                <div className="bg-white flex justify-center items-center p-6 h-[120px]">
                  <Image
                    src= "/images/help-1.png"
                    alt={card.title}
                    width={120}
                    height={80}
                    className="object-contain max-h-full"
                  />
                </div>

                <div className="bg-[#efe7f3] text-center p-4 flex flex-col flex-1 justify-between">
                  <div className="mb-4">
                    <p className="text-lg font-bold text-black">
                      {card.title}
                    </p>
                    <p className="text-text text-xs sm:text-sm mt-1">
                      {card.subtitle}
                    </p>
                  </div>

                  <button className="text-xs font-semibold bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg transition-colors shadow-sm active:scale-95">
                    {card.button}
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </Container>
    </section>
  );
}