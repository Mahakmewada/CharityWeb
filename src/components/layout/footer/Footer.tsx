"use client";

import Button from "@/src/components/common/Button";
import Container from "@/src/components/common/Container";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useGetFooterData } from "@/src/hooks/footer.hooks";

export default function Footer() {
  const router = useRouter();
  const { data, isLoading } = useGetFooterData();
  const pathname = usePathname();

  const hideButtons = pathname === "/view-all-services";
  if (isLoading) {
    return (
      <section className="relative">
        <div className="bg-[#F7EEFA] text-center pt-12 md:pt-16 pb-6 px-4">
          <p className="text-base text-gray-500">Loading...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative">

      {!hideButtons && (
        <>
          <div className="hidden md:flex bg-white h-16 md:h-20" />
          <div
            className="
          hidden md:flex
          absolute left-1/2 top-20
          -translate-x-1/2 -translate-y-1/2
          gap-4 z-10
        "
          >
            <Button
              onClick={() => router.push("/book-appointment")}
              variant="secondary"
              className="px-4 py-3 flex items-center gap-2"
            >
              <Image
                src="/images/footer1.png"
                alt="Book Appointment"
                width={28}
                height={28}
              />
              Book Appointment →
            </Button>

            <Button
              onClick={() => router.push("/contact-us")}
              className="px-6 py-3 flex items-center gap-2"
            >
              <Image
                src="/images/footer2.png"
                alt="Contact Us"
                width={28}
                height={28}
              />
              Contact Us →
            </Button>
          </div>
        </>
      )}
      <div className="bg-[#F7EEFA] text-center pt-12 md:pt-16 pb-6 px-4">
        <p className="text-2xl md:text-4xl font-bold mb-4">
          {data?.heading}
        </p>

        <p className="max-w-4xl mx-auto text-xs md:text-base text-[#010101] leading-relaxed">
          {data?.aboutText}
        </p>

        <div className="flex justify-center gap-6 mt-6">
          {data?.socialLinks?.facebook && (
            <a
              href={data?.socialLinks?.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/Facebook.png"
                alt="Facebook"
                width={23}
                height={24}
              />
            </a>
          )}
          {data?.socialLinks?.twitter && (
            <a
              href={data?.socialLinks?.twitter}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/twitter-black.png"
                alt="Twitter"
                width={23}
                height={20}
              />
            </a>
          )}
          {data?.socialLinks?.youtube && (
            <a
              href={data?.socialLinks?.youtube}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/youtube-black.png"
                alt="Youtube"
                width={23}
                height={17}
              />
            </a>
          )}
          {data?.socialLinks?.linkedin && (
            <a
              href={data?.socialLinks?.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/linkedin.png"
                alt="LinkedIn"
                width={20}
                height={20}
              />
            </a>
          )}
        </div>
      </div>

      <Container>
        <div className="bg-white py-6">
          <div
            className="
              flex flex-col md:flex-row
              justify-between
              gap-4
              text-xs md:text-sm
              text-gray-600
              text-left
            "
          >
            <div className="flex items-center gap-2">
              <Image
                src="/images/Phone.png"
                alt="Phone"
                width={17}
                height={17}
                className="w-[13px] h-[13px] md:w-[17px] md:h-[17px]"
              />
              <span>{data?.contactDetails?.phoneNumber}</span>
            </div>

            <div className="flex items-center gap-2 break-all">
              <Image
                src="/images/mail.png"
                alt="Email"
                width={18}
                height={15}
                className="w-[14px] h-[12px] md:w-[18px] md:h-[15px]"
              />
              <span>{data?.contactDetails?.emailAddress}</span>
            </div>

            <div className="flex items-center gap-2">
              <Image
                src="/images/location.png"
                alt="Location"
                width={17}
                height={19}
                className="w-[14px] h-[15px] md:w-[17px] md:h-[19px]"
              />
              <span>{data?.contactDetails?.address}</span>
            </div>
          </div>

          <div className="text-center text-xs md:text-base text-text mt-5 border-t border-[#D9D9D9] pt-4">
            © 2026 | Initiative for hope.
            <span className="text-blue-600 cursor-pointer ms-2 underline">
              Terms & Privacy
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}