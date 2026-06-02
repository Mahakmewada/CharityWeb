'use client';

import Container from "@/src/components/common/Container";
import { CheckCircle } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import useGetServices from "../hooks/useGetServices";
import { getImageUrl } from "../lib/utils/getImageUrl";
import serviceImg from '../../public/images/service1-a.png'
type ServiceItem = {
  _id: string;
  name: string;
  subtitle: string;
  image?: string;
  category?: {
    _id: string;
    name: string;
    description?: string;
  };
};

const categoryMeta: Record<
  string,
  { color: string; icon: string }
> = {
  "Identity & Government Services": {
    color: "bg-red-600",
    icon: "/images/service1p.png",
  },
  "Document & Administrative Support": {
    color: "bg-blue-600",
    icon: "/images/service2p.png",
  },
  "Testing & Credentials": {
    color: "bg-red-600",
    icon: "/images/service3p.png",
  },
  "Space & Facility Rentals": {
    color: "bg-blue-600",
    icon: "/images/service4p.png",
  },
};

export default function ServicesOverview() {
  const { data: servicesData = [], isLoading, isError } = useGetServices();
  const router = useRouter();

 const services: ServiceItem[] = Array.isArray(servicesData)
  ? servicesData.filter(s => s.subtitle && s.name).map(s => ({
      ...s as ServiceItem,  
    }))
  : [];

  const groupedSections = Object.values(
    services.reduce((acc: Record<string, any>, service: ServiceItem) => {
      const categoryName = service.category?.name || "Other Services";

      if (!acc[categoryName]) {
        acc[categoryName] = {
          title: categoryName,
          color: categoryMeta[categoryName]?.color || "bg-blue-600",
          icon: categoryMeta[categoryName]?.icon || "/images/service1p.png",
          items: [],
        };
      }

      acc[categoryName].items.push({
        id: service._id,
        icon: service.image || "/images/service1-a.png",
        title: service.name,
        desc: service.subtitle,
      });

      return acc;
    }, {})
  );

  if (isLoading) {
    return (
      <section className="py-12 md:py-16">
        <Container>
          <p className="text-center text-gray-500">Loading services...</p>
        </Container>
      </section>
    );
  }

  if (isError) {
    return (
      <section className="py-12 md:py-16">
        <Container>
          <p className="text-center text-red-500">Failed to load services.</p>
        </Container>
      </section>
    );
  }

  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-14 gap-x-12">
          {groupedSections.map((section: any, i) => (
            <div key={i} className="relative pl-10 sm:pl-0">
              <div className="flex items-center gap-4 mb-6">
                <div className={`${section.color} p-3 rounded-full`}>
                  <Image
                    src={section.icon }
                    alt={section.title}
                    width={30}
                    height={30}
                    className="w-6 h-6 sm:w-8 sm:h-8"
                  />
                </div>

                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold">
                  {section.title}
                </h3>
              </div>

              <div
                className="
                  absolute
                  left-[57px] sm:left-[30px]
                  top-[64px]
                  bottom-0
                  w-[1px]
                  bg-gray-300
                "
              />
              <div className="ml-10 sm:ml-16 space-y-6">
                {section.items.map((item: any) => {
                  const icon = getImageUrl( "/images/service1-a.png");
                  return (
                    <div key={item.id} className="flex gap-4">
                      <Image
                        src={serviceImg}
                        alt={item.title}
                        width={25}
                        height={25}
                        className="w-5 h-5 sm:w-6 sm:h-6 mt-1 shrink-0 object-contain"
                      />

                      <div>
                        <p className="font-semibold text-sm sm:text-base">
                          {item.title}
                        </p>

                        <p className="text-sm text-gray-600">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        <div
          className="
            max-w-2xl
            bg-green-100
            text-green-800
            flex items-start
            gap-3
            text-sm
            p-4
            rounded-md
            mt-14
          "
        >
          <CheckCircle
            className="text-green-600 shrink-0 mt-[2px]"
            size={18}
          />

          <span>
            Need to schedule a Pearson VUE exam?
            Please visit home.pearsonvue.com to book your test.
          </span>
        </div>

        <div
          className="
            flex
            flex-col
            sm:flex-row
            justify-center
            items-center
            gap-4
            sm:gap-6
            mt-10
          "
        >
          <button
            onClick={() => router.push("/book-appointment")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-md w-full sm:w-auto"
          >
            Book an Appointment
          </button>

          <button
            onClick={() => router.push("/contact-us")}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md w-full sm:w-auto"
          >
            Contact Us
          </button>
        </div>
      </Container>
    </section>
  );
}