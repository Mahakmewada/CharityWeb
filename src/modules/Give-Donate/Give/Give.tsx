"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

interface GiveProps {
  title?: string;
  subtitle?: string;
  moneyTitle?: string;
  moneyDesc?: string;
  amounts?: string[];
  giveByMailLabel?: string;
  giveByMailLink?: string;
  faqTitle?: string;
  faqQuestion?: string;
  faqAnswer?: string;
  goodsTitle?: string;
  goodsDesc?: string;
  goodsList?: string[];
  goodsQuestion?: string;
  goodsAnswer?: string;
  phoneLabel?: string;
  phoneNumber?: string;
}

const Give = ({
  title = "Support V'Peters Initiative",
  subtitle = "Help us serve our community by making a donation today.",
  moneyTitle = "Donate Money",
  moneyDesc = "Your financial contribution supports vital services for our community.",
  amounts = ["$25", "$50", "$100", "Other"],
  giveByMailLabel = "Give by Mail",
  giveByMailLink = "#",
  faqTitle = "Frequently Asked Questions",
  faqQuestion = "Is my donation tax-deductible?",
  faqAnswer = "Yes! V'Peters Initiative is a 501(c)(3) nonprofit organization...",
  goodsTitle = "Donate Goods",
  goodsDesc = "Provide much-needed items to support our programs and clients.",
  goodsList = [],
  goodsQuestion = "Do you accept item donations?",
  goodsAnswer = "Yes! You can drop off items at our office...",
  phoneLabel = "Have questions about donating? Call us at",
  phoneNumber = "(253) 555-1234",
}: GiveProps) => {
  const router = useRouter();

  return (
    <section className="bg-gray-50 py-12">
      <div className="mx-auto max-w-6xl px-4">
        {/* Header Section */}
        <div className="flex items-center gap-4">
          <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
          <h2 className="whitespace-nowrap text-center text-xl font-semibold md:text-2xl">
            {title}
          </h2>
          <div className="h-[1px] flex-1 bg-[#D9D9D9]" />
        </div>

        <p className="mt-5 text-center text-sm text-text md:text-lg">
          {subtitle}
        </p>

        <div className="mx-auto mt-10 max-w-6xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            
            {/* 1. Donate Money Card */}
            <div className="order-1 rounded-lg bg-white p-8 shadow-[0_15px_40px_rgba(0,0,0,0.15)] md:order-1">
              <div className="flex flex-col items-center text-center">
                <Image
                  src="/images/give1.svg"
                  alt="Donate Money"
                  width={100}
                  height={100}
                  className="h-[80px] w-[80px] md:h-[100px] md:w-[100px]"
                />
                <p className="mt-5 font-serif text-2xl font-bold text-black">
                  {moneyTitle}
                </p>
                <p className="mt-3 max-w-md text-lg leading-8 text-[#1f1f1f]">
                  {moneyDesc}
                </p>

                <button onClick={() => router.push('/donate')} className="mt-8 inline-flex items-center gap-2 rounded-md bg-[#e10600] px-8 py-2 text-lg font-semibold text-white transition hover:opacity-90">
                  Give Online <span className="text-xl">›</span>
                </button>

                <div className="mt-6 flex flex-wrap justify-center gap-4">
                  {amounts.map((amount) => (
                    <button
                      key={amount}
                      className="min-w-[76px] rounded-md border border-[#939393] bg-[#F6F6F6] px-5 py-2 text-lg font-semibold text-black hover:bg-gray-50"
                    >
                      {amount}
                    </button>
                  ))}
                </div>

                <div className="mt-8 w-full border-t border-[#010101] pt-4">
                  <a href={giveByMailLink} target="_blank" className="text-lg font-semibold text-[#e10600] underline underline-offset-4">
                    {giveByMailLabel}
                  </a>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <Image src="/images/visa.svg" alt="Visa" width={55} height={38} />
                    <Image src="/images/card.svg" alt="Master Card" width={55} height={38} />
                    <Image src="/images/amex.svg" alt="Amex" width={55} height={38} />
                    <Image src="/images/discover.svg" alt="Discover" width={55} height={38} />
                  </div>
                </div>
              </div>
            </div>

            <div className="order-2 rounded-md bg-[#F6F6F6] px-8 py-10 shadow-sm md:order-3">
              <h3 className="text-center font-serif text-2xl font-semibold text-black md:text-[24px]">
                {faqTitle}
              </h3>
              <h4 className="mt-5 text-center text-lg font-semibold text-black">
                {faqQuestion}
              </h4>
              <p className="mx-auto mt-5 max-w-xl text-center text-sm leading-7 text-[#6c6c6c] md:text-base">
                {faqAnswer}
              </p>
            </div>

            <div className="order-3 rounded-lg bg-white p-8 shadow-[0_15px_40px_rgba(0,0,0,0.15)] md:order-2">
              <div className="flex flex-col items-center text-center">
                <Image
                  src="/images/give2.svg"
                  alt="Donate Goods"
                  width={100}
                  height={100}
                  className="h-[80px] w-[80px] md:h-[100px] md:w-[100px]"
                />
                <p className="mt-5 font-serif text-2xl font-bold text-black">
                  {goodsTitle}
                </p>
                <p className="mt-3 max-w-md text-lg leading-8 text-[#1f1f1f]">
                  {goodsDesc}
                </p>

                <div className="mt-6 flex w-full flex-col items-start gap-4">
                  <ul className="list-disc space-y-3 pl-6 text-left text-lg leading-8 text-black">
                    {goodsList.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex w-full flex-col gap-4 sm:flex-row sm:justify-center">
                  <button onClick={() => router.push('/drop-off')} className="rounded-md bg-[#005fc9] px-8 py-3 text-lg font-semibold text-white hover:opacity-90">
                    Drop-Off Donations
                  </button>
                  <button onClick={() => router.push('/request')} className="rounded-md bg-[#e10600] px-8 py-3 text-lg font-semibold text-white hover:opacity-90">
                    Request Pickup
                  </button>
                </div>
              </div>
            </div>

            <div className="order-4 rounded-md bg-[#f7f7f7] px-8 py-10 shadow-sm md:order-4">
              <p className="text-center font-serif text-[22px] font-semibold text-black md:text-[24px]">
                {goodsQuestion}
              </p>
              <p className="mx-auto mt-6 max-w-xl text-center text-sm leading-7 text-[#6c6c6c] md:text-base">
                {goodsAnswer}
              </p>
              <p className="mt-8 text-center text-sm text-[#6c6c6c] md:text-lg">
                {phoneLabel} <span className="font-semibold">{phoneNumber}</span>
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Give;