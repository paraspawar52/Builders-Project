"use client";

import Link from "next/link";

export default function BuilderCard({
  name,
  totalProjects,
  buttonText = "View Builder",
  link = "#",
}) {

  const firstLetter = name?.charAt(0).toUpperCase();

  return (
    <div className="
      flex flex-col items-center text-center 
      p-5 sm:p-6 md:p-7 
      bg-white rounded-xl 
      shadow-md hover:shadow-2xl 
      transition-all duration-300 
      hover:-translate-y-2 hover:scale-[1.02]
    ">

      {/* Logo */}
      <div className="
        w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20
        rounded-full bg-blue-100 text-blue-700 
        flex items-center justify-center 
        text-xl sm:text-2xl md:text-3xl 
        font-bold mb-4
        transition duration-300
      ">
        {firstLetter}
      </div>

      {/* Builder Name */}
      <h3 className="
        text-base sm:text-lg md:text-xl 
        font-semibold text-gray-800
      ">
        {name}
      </h3>

      {/* Project Count */}
      <p className="
        text-gray-500 
        text-sm sm:text-base 
        mt-2
      ">
        {totalProjects} Projects
      </p>

      {/* Button */}
      <Link href={link} className="mt-5 w-full">
        <button className="
          w-full 
          bg-blue-600 hover:bg-blue-700 
          text-white 
          py-2.5 sm:py-3 
          rounded-lg 
          font-medium 
          text-sm sm:text-base
          transition duration-300
          shadow-md hover:shadow-lg
        ">
          {buttonText}
        </button>
      </Link>

    </div>
  );
}