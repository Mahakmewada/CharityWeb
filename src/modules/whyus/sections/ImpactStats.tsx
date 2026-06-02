"use client";

import Container from "@/src/components/common/Container";
import Image from "next/image";
import { CheckCircle } from "lucide-react";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";

interface StatItem {
  number: string;
  label: string;
}

interface ImpactStatsProps {
  title1?: string;
  image1?: string;
  stats?: StatItem[];
  title2?: string;
  image2?: string;
  listItems?: string[];
}

export default function ImpactStats({
  title1,
  image1,
  stats = [],
  title2,
  image2,
  listItems = [],
}: ImpactStatsProps) {
  return (
    <section className="bg-[#FDFDFD] py-16 md:py-14 overflow-hidden">
      <Container>
        {/* --- SECTION 1: STATS --- */}
        <div className="relative mb-32">
          {/* Decorative Background Strip (Desktop Only) */}
          <div className="
            hidden md:block
            absolute
            top-1/2
            left-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-screen
            h-44 lg:h-52
            bg-[#FFFFFF]
            shadow-[0_10px_60px_rgba(0,0,0,0.08)]
            z-0
          " />

          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-2xl md:text-4xl font-bold mb-10 text-black">
                {title1 || "Our Impact by the Numbers"}
              </h2>

              <div className="flex flex-wrap gap-6 items-center">
                {stats.map((stat, index) => (
                  <React.Fragment key={index}>
                    <Stat number={stat.number} label={stat.label} />
                    {index < stats.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </div>
            </div>

            <div className="order-1 md:order-2">
              <Image
                src={getImageUrl(image1) || "/images/impact1.png"}
                alt="Impact Stats"
                width={526}
                height={344}
                className="rounded-2xl w-full object-cover shadow-sm"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="relative z-10 grid md:grid-cols-2 gap-10 items-center">
            <div className="order-1 md:order-none">
              <Image
                src={getImageUrl(image2) || "/images/impact2.png"}
                alt="Who We Support"
                width={526}
                height={277}
                className="rounded-2xl w-full h-auto object-cover"
              />
            </div>

            <div className="order-2">
              <h2 className="text-2xl md:text-4xl font-bold mb-8 text-black">
                {title2 || "Who We Support"}
              </h2>

              <ul className="space-y-5">
                {listItems.map((item, index) => (
                  <ListItem key={index} text={item} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}


function Stat({ number, label }: StatItem) {
  return (
    <div className="flex flex-col">
      <p className="text-xl md:text-2xl font-bold text-red-600">{number}</p>
      <p className="text-text whitespace-pre-line text-sm md:text-base font-medium">
        {label}
      </p>
    </div>
  );
}

function Divider() {
  return (
    <div className="hidden lg:flex flex-col items-center mx-2">
      <span className="w-2 h-2 bg-red-500 rounded-full mb-2"></span>
      <span className="w-px h-12 bg-gray-300"></span>
    </div>
  );
}

function ListItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-3 group">
      <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={18} />
      <span className="text-gray-800 text-sm md:text-base leading-relaxed">
        {text}
      </span>
    </li>
  );
}

import React from "react"; 