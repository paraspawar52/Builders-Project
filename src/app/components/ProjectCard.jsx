"use client";

import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({
  id,
  image,
  builder,
  title,
  location,
  price,
}) {
  return (
    <Link href={`/projects/${id}`}>

      <div className="group cursor-pointer bg-white rounded-xl shadow-md overflow-hidden 
                      transition-all duration-300 ease-in-out
                      hover:-translate-y-2 hover:shadow-2xl hover:scale-[1.02]">

        {/* Image */}
        <div className="relative w-full h-56 overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width:768px) 100vw, (max-width:1200px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Content */}
        <div className="p-4">
          <p className="text-sm text-gray-500">{builder}</p>

          <h3 className="text-lg font-semibold text-gray-800 mt-1 group-hover:text-blue-600 transition-colors duration-300">
            {title}
          </h3>

          <p className="text-sm text-gray-500 mt-1">
            {location}
          </p>

          <p className="text-md font-semibold text-gray-800 mt-2">
            {price}
          </p>

          <button className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 
                             text-white py-2 rounded-lg font-medium 
                             transition duration-300">
            View Details
          </button>
        </div>

      </div>

    </Link>
  );
}