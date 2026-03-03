"use client";

import Image from "next/image";
import Link from "next/link";
import BuilderCard from "./BuilderCard";

export default function Hero() {
  return (
<section className="relative w-full h-[48vh] lg:h-[52vh]">
      {/* Background Image */}
      <Image
        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
        alt="Luxury Apartments in India"
        fill
        priority
       
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black/90"></div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-6">

        <div className="max-w-4xl">
          <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-snug">
            Explore Projects from India’s
            <span className="block">Trusted Builders</span>
          </h1>

          <p className="text-gray-200 mt-4 text-sm sm:text-base md:text-lg leading-relaxed">
            Find premium apartments, villas & luxury homes across
            top cities with verified listings and trusted developers.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <Link href="/builders">
              <button className="w-full sm:w-auto bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 shadow-lg hover:scale-105">
                Browse Builders
              </button>
            </Link>

            <Link href="/projects">
              <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition duration-300 shadow-lg hover:scale-105">
                Browse Projects
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Builder Cards */}
<div className="relative z-20 max-w-[1200px] mx-auto -mt-12 sm:-mt-8 lg:-mt-16 px-4 sm:px-6 pb-10 sm:pb-0">        <div className="bg-white rounded-2xl shadow-2xl p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          
          <BuilderCard 
            name="Prestige" 
            totalProjects="120+" 
            link="/builders/prestige"
          />

          <BuilderCard 
            name="TATA Housing" 
            totalProjects="200+" 
            link="/builders/tata-housing"
          />

          <BuilderCard 
            name="Sobha" 
            totalProjects="330+" 
            link="/builders/sobha"
          />

        </div>
      </div>

    </section>
  );
}