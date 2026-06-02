'use client';

import Container from '@/src/components/common/Container';
import Image from 'next/image';
import React from 'react';
import useGetServices from '@/src/hooks/useGetServices';
import { getImageUrl } from '@/src/lib/utils/getImageUrl';

const fallbackImage = '/images/about.png';

// CMS Props Interface
interface ProfessionalServicesProps {
  title?: string;
  itemsToShow?: number;
}

const ProfessionalServices = ({ 
  title, 
  itemsToShow = 4 
}: ProfessionalServicesProps) => {
  const { data: services = [], isLoading, isError } = useGetServices();

  // CMS ke 'itemsToShow' field ke basis pe filter aur slice
  const visibleServices = services
    .filter((service) => service.status === 'active')
    .slice(0, itemsToShow || 4);

  return (
    <div className="bg-gradient-to-b from-pink-50 via-pink-50 to-pink-0 py-10">
      {/* Dynamic Title from CMS */}
      <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
        {title || "Professional Services"}
      </h2>

      <Container>
        {isLoading ? (
          <div className="text-center text-black text-lg">
            Loading services...
          </div>
        ) : isError ? (
          <div className="text-center text-red-600 text-lg">
            Failed to load services
          </div>
        ) : !visibleServices.length ? (
          <div className="text-center text-black text-lg">
            No services found
          </div>
        ) : (
          <div className="w-full overflow-hidden">
            <div
              className="
                flex md:grid
                md:grid-cols-2 lg:grid-cols-4
                gap-6
                overflow-x-auto
                lg:overflow-visible
                px-4 lg:px-0
                snap-x snap-mandatory
                scroll-smooth
                [-ms-overflow-style:none]
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
                pb-5
              "
            >
              {visibleServices.map((service) => {
                // Image URL fix using utility
                const iconUrl = service.image ? getImageUrl(service.image) : fallbackImage;
                
                return (
                  <div
                    key={service._id}
                    className="
                    min-w-[75%]
                    sm:min-w-[60%]
                    md:min-w-0
                    snap-center
                    bg-white rounded-xl overflow-hidden
                    shadow-md hover:shadow-lg
                    transition-shadow
                    flex flex-col
                  "
                  >
                    <div className="relative w-full h-[150px] overflow-hidden">
                      <Image
                        src={iconUrl}
                        alt={service.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-col flex-grow py-4 px-8">
                      <p className="text-lg md:text-xl font-bold text-black text-center mb-3 md:min-h-[50px]">
                        {service.name}
                      </p>

                      <p className="text-text text-sm md:text-md text-center flex-grow line-clamp-3 mb-4">
                        {service.subtitle || 'No description available'}
                      </p>

                      <a
                        href={`/services/${service._id}`}
                        className="text-primary font-semibold flex justify-center items-center gap-1 mt-auto"
                      >
                        Learn More
                        <span className="text-lg">›</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </Container>
    </div>
  );
};

export default ProfessionalServices;