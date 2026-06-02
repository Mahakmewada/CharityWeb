"use client";

import Button from '@/src/components/common/Button'
import Container from '@/src/components/common/Container'
import Image from 'next/image'
import React from 'react'
import { useRouter } from 'next/navigation'

// Props interface as per your config fields
interface AboutSectionProps {
    title?: string;
    description?: string;
    image?: string;
    buttonText?: string;
    buttonLink?: string;
}

const AboutSection = ({
    title,
    description,
    image,
    buttonText,
    buttonLink
}: AboutSectionProps) => {
    const router = useRouter();

    return (
        <div className="bg-[#f8cece] md:pt-42 shadow-lg py-12 md:py-24">
            <Container>
                <div className="flex flex-col md:flex-row items-center gap-12">
                    {/* Left Side: Content */}
                    <div className="md:w-1/2 text-center md:text-left flex flex-col items-center md:items-start">
                        
                        <h2 className="text-2xl md:text-4xl font-bold text-black mb-6">
                            {title || "About V'Peters Initiative"}
                        </h2>

                        <p className="text-sm md:text-lg text-text leading-relaxed mb-8">
                            {description || "We are a dedicated nonprofit organization committed to supporting immigrants and low-income families in our community."}
                        </p>

                        <Button onClick={() => router.push(buttonLink || '/why-us')}>
                            {buttonText || "Learn More"}
                            <span className="ml-2 text-lg">›</span>
                        </Button>
                    </div>

                    {/* Right Side: Image */}
                    <div className="md:w-1/2">
                        <Image
                            src={image || "/images/about.png"}
                            alt={title || "About Image"}
                            width={575}
                            height={350}
                            className="rounded-lg object-cover"
                            priority
                        />
                    </div>
                </div>
            </Container>
        </div>
    )
}

export default AboutSection