"use client";

import Image from "next/image";
import Link from "next/link";

const builders = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Premium Builder ${i + 1}`,
  slug: `premium-builder-${i + 1}`,
  description:
    "Leading real estate developer known for quality construction, timely delivery, RERA approved projects and premium residential developments across major Indian cities.",
  location: ["Bangalore", "Mumbai", "Hyderabad", "Pune", "Chennai"][i % 5],
  experience: `${20 + (i % 20)}+ Years Experience`,
  rating: (4 + (i % 10) / 10).toFixed(1),
  image: `https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop&sig=${i}`,
}));

export default function BuildersPage() {
  return (
    <div className="bg-gray-50">

      {/* HERO */}
      <section className="relative h-[45vh] w-full">
        <Image
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
          alt="Top Builders"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 to-black/60 flex items-center justify-center text-center px-6">
          <div className="max-w-3xl text-white">
            <h1 className="text-3xl md:text-5xl font-bold leading-tight">
              Explore India’s Top Real Estate Developers
            </h1>
            <p className="mt-4 text-gray-200 text-lg">
              Compare 50+ verified builders with proven track record in
              residential & commercial developments.
            </p>
          </div>
        </div>
      </section>

      {/* MAIN SECTION */}
      <section className="max-w-[1400px] mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-4 gap-12">

        {/* LEFT - BUILDER CARDS */}
        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {builders.map((builder) => (
              <div
                key={builder.id}
                className="bg-white rounded-2xl shadow-md overflow-hidden hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border border-gray-100"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={builder.image}
                    alt={builder.name}
                    fill
                    className="object-cover transition-transform duration-500 hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {builder.name}
                  </h3>

                  <p className="text-sm text-gray-500 mt-1">
                    📍 {builder.location}
                  </p>

                  <p className="text-sm text-gray-600 mt-3 leading-6">
                    {builder.description}
                  </p>

                  <div className="flex justify-between items-center mt-4 text-sm">
                    <span className="text-indigo-600 font-semibold">
                      {builder.experience}
                    </span>
                    <span className="text-yellow-500 font-semibold">
                      ⭐ {builder.rating}
                    </span>
                  </div>

                  <Link href={`/builders/${builder.slug}`}>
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

  {/* Sticky Image Only */}
  {/* <div className="sticky top-28"> */}
    <div className="relative rounded-2xl overflow-hidden shadow-xl">
      <div className="relative h-72 w-full">
        <Image
          src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
          alt="Luxury Living"
          fill
          className="object-cover"
        />
      </div>

      {/* Overlay Text */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6">
        <div className="text-white">
          <h4 className="text-xl font-bold">
            Find Your Dream Property
          </h4>
          <p className="text-sm mt-2 text-gray-200">
            Discover premium homes in prime locations with trusted developers.
          </p>
        </div>
      </div>
    {/* </div> */}
  </div>

  {/* Contact Box - Normal Scroll */}
  <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-300 sticky top-28">
    <h3 className="text-2xl font-bold text-gray-900 mb-6">
      Contact Us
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
      Request Consultation
    </button>
  </div>

</div>

      </section>

    </div>
  );
}