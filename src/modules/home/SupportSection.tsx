'use client'
import Button from "@/src/components/common/Button";
import Container from "@/src/components/common/Container";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface SupportSectionProps {
    title?: string;
    donateHeading?: string;
    donateDesc?: string;
    goodsHeading?: string;
    goodsDesc?: string;
    mailLink?: string;
}

export default function SupportSection({
    title,
    donateHeading,
    donateDesc,
    goodsHeading,
    goodsDesc,
    mailLink
}: SupportSectionProps) {
    const router = useRouter();

    return (
        <section className="pt-8 bg-[#222520] md:bg-[linear-gradient(to_bottom,_#222520_50%,_#F7CCCC_50%)] pb-12 md:pb-0">

            <h2 className="text-white text-center text-2xl md:text-4xl font-semibold mb-10">
                {title || "Support V'Peters Initiative"}
            </h2>

            <Container>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                    {/* Left Card: Donate Money */}
                    <div className="bg-[#1E211D] text-white rounded-lg p-8 md:p-14 text-center shadow-xl flex flex-col items-center">

                        <Image
                            src="/images/support1.png"
                            alt="Donate Money"
                            width={80}
                            height={80}
                            priority
                            className="mx-auto mb-4 w-[48px] h-[48px] md:w-[80px] md:h-[80px]"
                        />

                        <p className="text-lg md:text-2xl font-semibold mb-2">
                            {donateHeading || "Donate Money"}
                        </p>

                        <p className="text-gray-300 text-xs md:text-lg mb-6 max-w-sm">
                            {donateDesc || "Your financial contribution supports vital services for our community."}
                        </p>

                        <Button onClick={() => router.push('/donate')} className="text-xs md:text-md px-8">
                            Give Online →
                        </Button>

                        <div className="grid grid-cols-4 gap-2 mt-6 w-full max-w-xs">
                            {["$25", "$50", "$100", "Other"].map((amt) => (
                                <button
                                    key={amt}
                                    onClick={() => router.push('/donate')}
                                    className="bg-[#F6F6F6] text-text py-1 rounded text-xs md:text-base w-full hover:bg-gray-200 transition-colors"
                                >
                                    {amt}
                                </button>
                            ))}
                        </div>

                        <hr className="border-gray-600 w-full my-5" />

                        <a 
                            href={mailLink || "#"} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-white border border-white px-6 py-2 rounded-md text-sm hover:bg-white hover:text-black transition-all"
                        >
                            Give by Mail
                        </a>
                    </div>

                    {/* Right Card: Donate Goods */}
                    <div className="bg-[#1E211D] text-white rounded-lg p-8 md:p-14 text-center shadow-xl flex flex-col items-center">

                        <Image
                            src="/images/support2.png"
                            alt="Donate Goods"
                            width={80}
                            height={80}
                            priority
                            className="mx-auto mb-4 w-[47px] h-[47px] md:w-[80px] md:h-[80px]"
                        />

                        <p className="text-lg md:text-2xl font-semibold mb-2">
                            {goodsHeading || "Donate Goods"}
                        </p>

                        <p className="text-gray-300 text-xs md:text-lg mb-4 max-w-sm">
                            {goodsDesc || "Provide much-needed items to support our programs and clients."}
                        </p>

                        <ul className="text-white text-xs md:text-sm text-left space-y-2 mb-8 list-disc list-inside opacity-90">
                            <li>School and office supplies</li>
                            <li>Non-perishable food</li>
                            <li>Toiletries and hygiene products</li>
                            <li>Clothing, coats, shoes</li>
                            <li>New or gently used electronics</li>
                        </ul>

                        <div className="flex justify-center gap-4 flex-wrap mt-auto">
                            <Button onClick={() => router.push('/drop-off')} variant="secondary" className="text-xs md:text-md">
                                Drop-Off
                            </Button>

                            <Button onClick={() => router.push('/request')} className="text-xs md:text-md">
                                Request Pickup
                            </Button>
                        </div>

                    </div>

                </div>
            </Container>
        </section>
    );
}