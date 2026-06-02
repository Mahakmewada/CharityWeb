"use client";

import Button from "@/src/components/common/Button";
import Container from "@/src/components/common/Container";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useGetContactInfo } from "@/src/hooks/contact-info.hooks";

// CMS Props Interface
interface GetHelpSectionProps {
  heading?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
}

const GetHelpSection = ({
  heading,
  description,
  buttonText,
  buttonLink
}: GetHelpSectionProps) => {
  const router = useRouter();
  const { data: contactData, isLoading } = useGetContactInfo();

  if (isLoading) {
    return (
      <div className="bg-gradient-to-b from-pink-100 via-pink-100 to-pink-50 py-10">
        <Container>
          <div className="bg-white rounded-xl p-5 md:p-10 shadow-lg animate-pulse">
            <p className="text-sm text-gray-500 text-center">Loading contact information...</p>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-b from-pink-100 via-pink-100 to-pink-50 py-10">
      <Container>
        <div className="bg-white rounded-xl p-5 md:p-10 shadow-lg">
          <div className="flex flex-col md:flex-row gap-7">
            
            {/* Left Side: Contact Info (From API Hook) */}
            <div className="md:w-3/5 md:pr-12 md:border-r-2 md:border-gray-200">
              <p className="text-lg md:text-4xl font-bold text-black mb-5">
                {/* Yahan aap contact info ki main heading dikha sakte ho ya statis */}
                Contact Information
              </p>

              <div className="space-y-3 md:space-y-6">
                <div className="flex items-start gap-3">
                  <Image
                    src="/images/Phone.png"
                    alt="Phone"
                    width={18}
                    height={18}
                    className="mt-1 w-[14px] h-[14px] md:w-[18px] md:h-[18px]"
                  />
                  <span className="text-xs md:text-base text-black font-medium">
                    {contactData?.phoneNumber || "Phone number not available"}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Image
                    src="/images/mail.png"
                    alt="Mail"
                    width={18}
                    height={15}
                    className="mt-1 w-[14px] h-[12px] md:w-[18px] md:h-[15px]"
                  />
                  <span className="text-xs md:text-base text-black font-medium">
                    {contactData?.emailAddress || "Email address not available"}
                  </span>
                </div>

                <div className="flex items-start gap-3">
                  <Image
                    src="/images/location.png"
                    alt="Location"
                    width={17}
                    height={19}
                    className="mt-1 w-[14px] h-[15px] md:w-[17px] md:h-[19px]"
                  />
                  <span className="text-xs md:text-base text-black font-medium">
                    {contactData?.address || "Address not available"}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side: CMS Controlled Content */}
            <div className="md:w-3/4">
              <div className="flex items-start gap-3">
                <div className="hidden md:flex text-3xl flex-shrink-0">📅</div>

                <div className="text-center md:text-left flex flex-col items-center md:items-start">
                  <h3 className="text-base md:text-2xl font-bold text-primary mb-3">
                    {heading || "Need Immediate Assistance?"}
                  </h3>

                  <p className="text-gray-700 text-xs md:text-md leading-relaxed mb-6">
                    {description || "Our dedicated team is here to help you navigate through your challenges..."}
                  </p>

                  <Button
                    className="text-xs px-6 py-2"
                    onClick={() => router.push(buttonLink || "/contact-us")}
                  >
                    {buttonText || "Make Appointment"}
                    <span className="text-lg ml-2">›</span>
                  </Button>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </Container>
    </div>
  );
};

export default GetHelpSection;