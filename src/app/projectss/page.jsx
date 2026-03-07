"use client";

import Image from "next/image";
import Link from "next/link";

const projects = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Luxury Project ${i + 1}`,
  slug: `luxury-project-${i + 1}`,
  description:
    "Premium residential project offering modern apartments with world-class amenities, prime location connectivity and high investment potential.",
  location: ["Bangalore", "Mumbai", "Hyderabad", "Pune", "Chennai"][i % 5],
  price: `₹${70 + i} Lacs - ₹${1.5 + i / 10} Cr`,
  configuration: ["2 BHK", "3 BHK", "4 BHK"][i % 3],
  image: `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop&sig=${i}`,
}));

export default function ProjectsPage() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <section className="relative h-[45vh] w-full">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070&auto=format&fit=crop"
          alt="Top Projects"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/60 flex items-center justify-center text-center px-6">
          <div className="max-w-3xl text-white">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Explore Premium Residential Projects
            </h1>
            <p className="mt-4 text-gray-200 text-lg">
              Discover 50+ ongoing & ready-to-move luxury projects across India.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN SECTION */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-4 gap-12">

        {/* LEFT - PROJECT CARDS */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">

            {projects.map((project) => (
              <div
                key={project.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {project.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    📍 {project.location}
                  </p>

                  <p className="text-sm text-gray-600 mt-3 leading-6">
                    {project.description}
                  </p>

                  <div className="mt-4 text-sm space-y-1">
                    <p className="text-indigo-600 font-semibold">
                      {project.configuration}
                    </p>
                    <p className="text-gray-900 font-bold">
                      {project.price}
                    </p>
                  </div>

                  <Link href={`/projects/${project.slug}`}>
                    <button className="mt-6 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-medium transition">
                      View Details
                    </button>
                  </Link>
                </div>
              </div>
            ))}

          </div>
        </div>

        {/* RIGHT - SIDEBAR */}
<div className="lg:col-span-1 space-y-8">

  {/* Sticky Investment Image */}
  {/* <div className="sticky top-28"> */}
       <div className="relative rounded-2xl overflow-hidden shadow-xl">
      <div className="relative h-72 w-full">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
          alt="Luxury Investment"
          fill
          className="object-cover"
        />
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6">
        <div className="text-white">
          <h4 className="text-xl font-bold">
            Invest In Premium Projects
          </h4>
          <p className="text-sm mt-2 text-gray-200">
            Explore high-growth residential developments in top cities.
          </p>
        </div>
      </div>
    {/* </div> */}
  </div>

  {/* Enquiry Box - Normal Scroll */}
  <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-300 sticky top-28">
    <h3 className="text-2xl font-bold text-gray-900 mb-6">
      Enquire About Projects
    </h3>

    <input
      type="text"
      placeholder="Your Name"
      className="w-full bg-white border-2 border-gray-300 rounded-lg px-4 py-3 mb-4
                 text-gray-900 placeholder-gray-500
                 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="w-full bg-white border-2 border-gray-300 rounded-lg px-4 py-3 mb-4
                 text-gray-900 placeholder-gray-500
                 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition"
    />

    <input
      type="tel"
      placeholder="Phone Number"
      className="w-full bg-white border-2 border-gray-300 rounded-lg px-4 py-3 mb-6
                 text-gray-900 placeholder-gray-500
                 focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-200 transition"
    />

    <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition shadow-md">
      Submit Enquiry
    </button>
  </div>

</div>

      </section>

    </div>
  );
}