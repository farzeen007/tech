import React from 'react';
import Image from 'next/image';

export default function AboutStory() {
  return (
    <div className="flex w-full flex-col bg-white py-16 lg:pt-[100px] lg:pb-[110px]">
      {/* Founder Section */}
      <section className="relative container grid w-full grid-cols-1 items-center justify-center gap-10 px-4 md:grid-cols-2 lg:min-h-[700px] lg:gap-20 lg:px-20">
        {/* Portrait */}
        <div className="relative h-[300px] w-full overflow-hidden md:h-[500px] lg:h-[700px]">
          <Image src="/images/hero/ceo-1.avif" alt="Dyjan Antony" fill className="object-cover" />
        </div>

        {/* Text Content */}
        <div className="flex flex-col justify-center space-y-6 text-center md:text-left">
          <div className="flex flex-col items-center justify-center space-y-2 text-gray-900 md:items-start">
            <h1 className="medium lg:mb-6">Dyjan Antony</h1>
            <h5 className="light lg:mb-4">Founder & CEO</h5>
          </div>

          <span className="light  text-gray-600">
            Dyjan Antony is a <span className="text-blue-600">visionary entrepreneur</span> and
            global leader, specializing in technology-driven business transformation. With expertise
            in U.S. legal industry operations, software development, cloud computing, enterprise
            networking, and automation, he builds and scales high-impact enterprises by assembling
            top-tier leadership teams.
          </span>

          <span className="light text-gray-600">
            As the driving force behind UniLaw, Dyjan leads innovation in AI-driven automation,
            software solutions, and cloud infrastructure, empowering businesses with enhanced
            efficiency, security, and scalability. UniLaw optimizes legal industry workflows through
            advanced automation, streamlining operations for greater precision.
          </span>
          <span className="light text-gray-600">
            The Cloud and Networking Enterprises Division delivers cutting-edge cloud solutions that
            empower high-growth organizations with robust, scalable, and secure infrastructure. Our
            offerings are designed to enhance operational agility, optimize resource utilization,
            and ensure seamless connectivity across global networks. By integrating advanced
            automation, hybrid cloud strategies, and intelligent network orchestration, we enable
            enterprises to achieve digital resilience and accelerate innovation. Our focus on
            scalability, uptime, and performance ensures that businesses remain competitive,
            future-ready, and positioned for sustained growth in the evolving technology landscape.
          </span>
        </div>
      </section>
    </div>
  );
}
