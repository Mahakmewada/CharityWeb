'use client';

import Container from '@/src/components/common/Container';
import { useGetCategories } from '@/src/hooks/useGetCategories';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import React, { useMemo, useState } from 'react';

const fallbackIcons = [
  '/images/service1.png',
  '/images/service2.png',
  '/images/service3.png',
  '/images/service4.png',
];

// Props interface based on your CMS config
interface ServicesSectionProps {
  title?: string;
  visibleCount?: number;
  showDescription?: boolean;
}

const ServicesSection = ({
  title,
  visibleCount = 4, // Default value from config
  showDescription = true
}: ServicesSectionProps) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { data: categories = [], isLoading, isError } = useGetCategories();

  const services = useMemo(() => {
    // Agar CMS ne count limit di hai toh slice kar lenge
    const dataToProcess = categories.slice(0, visibleCount || 4);
    
    return dataToProcess.map((item, index) => ({
      _id: item._id,
      icon: item.image || fallbackIcons[index % fallbackIcons.length],
      title: item.name,
      description: item.description || 'No description available',
    }));
  }, [categories, visibleCount]);

  const nextSlide = () => {
    if (!services.length) return;
    setCurrentSlide((prev) => (prev + 1) % services.length);
  };

  const prevSlide = () => {
    if (!services.length) return;
    setCurrentSlide((prev) => (prev - 1 + services.length) % services.length);
  };

  const getVisibleSlides = () => {
    if (!services.length) return [];
    const slides = [];
    // Mobile par ya limited results par logic handle karne ke liye
    const displayCount = Math.min(4, services.length);

    for (let i = 0; i < displayCount; i++) {
      slides.push(services[(currentSlide + i) % services.length]);
    }
    return slides;
  };

  return (
    <div className="bg-gradient-to-b from-[#f8cece] via-pink-200 to-pink-100 py-12">
      <Container>
        <h2 className="text-3xl md:text-4xl font-bold text-black text-center mb-12">
          {title || "Our Services"} 
        </h2>

        {isLoading ? (
          <div className="text-center text-lg text-black">Loading categories...</div>
        ) : isError ? (
          <div className="text-center text-lg text-red-600">
            Failed to load categories
          </div>
        ) : !services.length ? (
          <div className="text-center text-lg text-black">No categories found</div>
        ) : (
          <div className="relative">
            {/* Arrows only if we have more services than visible */}
            {services.length > 4 && (
              <button
                onClick={prevSlide}
                className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 bg-red-600 hover:bg-red-700 text-white rounded-full p-2 shadow-lg"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <div className="w-full overflow-hidden">
              <div
                className="
                flex md:grid
                md:grid-cols-4
                gap-6
                overflow-x-auto
                md:overflow-visible
                px-4 md:px-2
                snap-x snap-mandatory
                scroll-smooth
                [-ms-overflow-style:none]
                [scrollbar-width:none]
                [&::-webkit-scrollbar]:hidden
              "
              >
                {/* Agar services 4 se kam hain toh normal map, warna slider logic */}
                {(services.length <= 4 ? services : getVisibleSlides()).map((service) => (
                  <div
                    key={service._id}
                    className="
                    min-w-[85%]
                    sm:min-w-[60%]
                    md:min-w-0
                    snap-center
                    bg-white rounded-xl
                    px-6 py-8
                    shadow-md hover:shadow-lg
                    transition-all
                    flex flex-col items-center text-center
                  "
                  >
                    <Image
                      src={service.icon}
                      alt={service.title}
                      width={84}
                      height={84}
                      priority
                    />

                    <p className="text-xl font-bold text-black my-4 min-h-[70px] flex items-center justify-center">
                      {service.title}
                    </p>

                    {/* CMS Check for Description */}
                    {showDescription && (
                      <p className="text-text text-lg mb-6 flex-grow">
                        {service.description}
                      </p>
                    )}

                    <a
                      href={`/services/${service._id}`}
                      className="text-primary font-medium flex items-center gap-1"
                    >
                      Learn More
                      <span className="text-lg">›</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>

            {services.length > 4 && (
              <button
                onClick={nextSlide}
                className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 bg-red-600 hover:bg-red-700 text-white rounded-full p-2 shadow-lg"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        )}
      </Container>
    </div>
  );
};

export default ServicesSection;