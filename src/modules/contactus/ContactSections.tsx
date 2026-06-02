"use client";

import Container from "@/src/components/common/Container";
import { useGetContactInfo } from "@/src/hooks/contact-info.hooks";
import Image from "next/image";
import React from "react";
import { getImageUrl } from "@/src/lib/utils/getImageUrl";

// Utility for time formatting
const formatTime = (time: any) => {
    if (!time) return "Closed";
    try {
        const [start, end] = time.split(" - ");
        const format = (t: string) => {
            let [hour, minutePart] = t.split(":");
            let [minute, period] = minutePart.split(" ");
            let p = period.toLowerCase() === "am" ? "a" : "p";
            return minute === "00" ? `${hour}${p}` : `${hour}:${minute}${p}`;
        };
        return `${format(start)}-${format(end)}`;
    } catch (e) {
        return time; // Fallback if format fails
    }
};

interface NewsItem {
    title: string;
    date: string;
    image: string;
}

interface ContactSectionsProps {
    news?: NewsItem[];
    showNews?: boolean;
    showMap?: boolean;
}

export default function ContactSections({
    news: cmsNews,
    showNews = true,
    showMap = true
}: ContactSectionsProps) {
    const { data, isLoading } = useGetContactInfo();
    
    // Default news fallback if CMS is empty
    const defaultNews = [
        { title: "Community Health Fair a Success", date: "March 26, 2026", image: "/images/about.png" },
        { title: "New Tutoring Program Launched", date: "March 26, 2026", image: "/images/about.png" },
        { title: "Annual School Supplies Drive", date: "March 26, 2026", image: "/images/about.png" },
    ];

    const displayNews = cmsNews && cmsNews.length > 0 ? cmsNews : defaultNews;

    if (isLoading) return <div className="py-20 text-center">Loading Contact Details...</div>;

    const hours = data?.hours;
    const social = data?.socialLinks;

    return (
        <section className="py-10">
            <Container>
                {/* --- Form & Info Section --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    
                    {/* Contact Form */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 order-1 lg:order-2">
                        <h2 className="text-2xl font-bold mb-6">Send Us a Message</h2>
                        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                            <input type="text" placeholder="Your Name" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-red-500 outline-none transition-all" />
                            <input type="email" placeholder="Your Email" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-red-500 outline-none transition-all" />
                            <input type="text" placeholder="Phone Number" className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-red-500 outline-none transition-all" />
                            <textarea rows={4} placeholder="Your Message..." className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-red-500 outline-none transition-all" />
                            <button className="w-full bg-red-600 hover:bg-red-700 text-white py-3.5 rounded-xl font-semibold transition-colors shadow-md active:scale-[0.98]">
                                Send Message
                            </button>
                        </form>
                    </div>

                    {/* Contact Info & Hours */}
                    <div className="space-y-6 order-2 lg:order-1">
                        {/* Info Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Image src="/images/contact1.svg" alt="Contact" width={30} height={30} />
                                <h2 className="font-bold text-2xl">Contact Information</h2>
                            </div>
                            <div className="space-y-4">
                                <InfoRow icon="/images/Phone.png" text={data?.phoneNumber} />
                                <InfoRow icon="/images/mail.png" text={data?.emailAddress} />
                                <InfoRow icon="/images/location.png" text={data?.address} />
                                <p className="text-sm text-gray-500 pt-2">
                                    Visit our <span className="text-blue-600 font-medium hover:underline cursor-pointer">FAQ</span> page for quick answers.
                                </p>
                            </div>
                        </div>

                        {/* Hours Card */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <Image src="/images/contact2.svg" alt="Hours" width={28} height={28} />
                                <h3 className="text-2xl font-bold">Hours</h3>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-3">
                                    <HourRow day="Monday" time={formatTime(hours?.monday)} />
                                    <HourRow day="Tuesday" time={formatTime(hours?.tuesday)} />
                                    <HourRow day="Wednesday" time={formatTime(hours?.wednesday)} />
                                </div>
                                <div className="space-y-3 md:border-l md:pl-6">
                                    <HourRow day="Thursday" time={formatTime(hours?.thursday)} />
                                    <HourRow day="Friday" time={formatTime(hours?.friday)} />
                                    
                                    {/* Social Links */}
                                    <div className="flex gap-4 pt-4 border-t border-gray-50 mt-2">
                                        {social?.facebook && <SocialIcon href={social.facebook} src="/images/facebook.png" />}
                                        {social?.twitter && <SocialIcon href={social.twitter} src="/images/twitter-black.png" />}
                                        {social?.youtube && <SocialIcon href={social.youtube} src="/images/youtube-black.png" />}
                                        {social?.linkedin && <SocialIcon href={social.linkedin} src="/images/linkedin.png" />}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* --- Map Section --- */}
                {showMap && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
                        <div className="rounded-2xl overflow-hidden shadow-md h-[260px] relative">
                            <Image src="/images/vpeter-building.svg" alt="Office" fill className="object-cover" />
                        </div>
                        <div className="rounded-2xl overflow-hidden shadow-md h-[260px] border border-gray-100">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.014846399131!2d-122.4194155!3d37.7749295!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzfCsDQ2JzI5LjciTiAxMjLCsDI1JzA5LjkiVw!5e0!3m2!1sen!2sus!4v1634567890123!5m2!1sen!2sus" 
                                className="w-full h-full border-0 grayscale"
                                loading="lazy"
                            />
                        </div>
                    </div>
                )}

                {/* --- News Section --- */}
                {showNews && (
                    <div className="mt-20">
                        <h2 className="text-3xl md:text-4xl font-bold mb-10">Latest News & Updates</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {displayNews.map((item, index) => (
                                <div key={index} className="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
                                    <div className="relative h-[210px] overflow-hidden">
                                        <Image src={getImageUrl(item.image)} alt={item.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                                    </div>
                                    <div className="p-5">
                                        <h3 className="font-bold text-xl mb-2 line-clamp-2">{item.title}</h3>
                                        <p className="text-gray-500 text-sm mb-5">{item.date}</p>
                                        <button className="bg-red-600 hover:bg-red-700 text-white text-xs px-5 py-2.5 rounded-lg font-bold transition-colors">
                                            Learn More ›
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </Container>
        </section>
    );
}

// Internal Sub-components for cleaner code
const InfoRow = ({ icon, text }: { icon: string, text?: string }) => (
    <div className="flex items-center gap-3">
        <Image src={icon} alt="icon" width={18} height={18} className="shrink-0" />
        <span className="text-gray-700 font-medium">{text || "N/A"}</span>
    </div>
);

const HourRow = ({ day, time }: { day: string, time: string }) => (
    <div className="flex justify-between md:justify-start md:gap-4 text-sm md:text-base">
        <span className="font-semibold text-gray-900 w-24">{day}</span>
        <span className="text-gray-600">{time}</span>
    </div>
);

const SocialIcon = ({ href, src }: { href: string, src: string }) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="hover:opacity-75 transition-opacity">
        <Image src={src} alt="Social" width={20} height={20} />
    </a>
);