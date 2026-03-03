"use client";
import Image from "next/image";
import Link from "next/link";

export default function ProjectDetails() {
  return (
    <div className="bg-gray-100 text-gray-900">

      {/* HERO SECTION */}
      <section className="relative w-full h-[65vh]">
        <Image
          src="https://images.unsplash.com/photo-1600047509358-9dc75507daeb?q=80&w=1600&auto=format&fit=crop"
          alt="Mahindra Eden"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/60 flex items-end">
          <div className="max-w-[1400px] mx-auto px-8 pb-12 text-white">
            <h1 className="text-4xl md:text-6xl font-bold">
              Mahindra Eden
            </h1>
            <p className="mt-3 text-xl">
              Kanakapura Road, Bangalore
            </p>
            <p className="mt-3 text-2xl font-semibold text-yellow-400">
              ₹80 Lacs – 2 Cr+
            </p>
          </div>
        </div>
      </section>

      {/* PROJECT DETAILS */}
      <section className="max-w-[1400px] mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-3 gap-16">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2">

          <h2 className="text-3xl font-bold mb-6">
            About The Project
          </h2>

         <p className="text-lg leading-8 text-gray-800 mb-8">
  Mahindra Eden is a thoughtfully designed premium residential development 
  situated in the rapidly growing corridor of Kanakapura Road, Bangalore. 
  Spread across acres of lush green landscapes, the project blends 
  contemporary architecture with nature-inspired living to create a 
  peaceful and sophisticated residential environment.
</p>

          <p className="text-lg leading-8 text-gray-800 mb-8">
  Every apartment is intelligently planned to maximize natural light, 
  cross ventilation, and usable space. The residences are crafted with 
  high-quality fittings, premium flooring, modular kitchens, and elegant 
  interiors that reflect modern urban lifestyles.
</p>


         <p className="text-lg leading-8 text-gray-800 mb-8">
  The community promotes sustainable and eco-conscious living through 
  rainwater harvesting systems, energy-efficient lighting, solar-powered 
  common areas, waste management solutions, and green open spaces. 
  Wide internal roads, landscaped gardens, and dedicated recreational zones 
  enhance the overall living experience.
</p>

<p className="text-lg leading-8 text-gray-800 mb-8">
  Strategically located close to metro connectivity, IT hubs, reputed 
  educational institutions, healthcare centers, and shopping destinations, 
  Mahindra Eden ensures seamless connectivity while offering a serene 
  residential atmosphere away from city congestion.
</p>

<p className="text-lg leading-8 text-gray-800 mb-12">
  Whether you are a first-time homebuyer, an investor, or a growing family 
  looking for long-term comfort and appreciation, Mahindra Eden offers 
  the perfect balance of luxury, convenience, and future growth potential.
</p>

          {/* UNIT DETAILS */}
          <h3 className="text-2xl font-semibold mb-6">
            Unit Configurations
          </h3>

          <div className="bg-white rounded-xl shadow-lg p-8 space-y-8">

  <div>
    <div className="flex justify-between text-lg font-medium">
      <span>2 BHK Premium Apartments</span>
      <span className="text-blue-600 font-semibold">Starting ₹80 Lacs</span>
    </div>
    <p className="text-gray-600 mt-2">
      Size Range: 1100 – 1300 sq.ft | Ideal for small families and working professionals.
      Smartly designed layouts with spacious living rooms and balconies.
    </p>
  </div>

  <div>
    <div className="flex justify-between text-lg font-medium">
      <span>3 BHK Luxury Apartments</span>
      <span className="text-blue-600 font-semibold">Starting ₹1.2 Cr</span>
    </div>
    <p className="text-gray-600 mt-2">
      Size Range: 1500 – 1800 sq.ft | Designed for larger families seeking comfort and elegance.
      Includes spacious master bedrooms, premium fittings, and large balconies.
    </p>
  </div>

</div>
          {/* AMENITIES */}
          <h3 className="text-2xl font-semibold mt-16 mb-8">
            Amenities
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
            {[
              "Infinity Swimming Pool",
  "Fully Equipped Modern Gymnasium",
  "Luxury Clubhouse with Lounge",
  "Children’s Play Area & Toddler Zone",
  "24x7 Security with CCTV Surveillance",
  "Landscaped Gardens & Green Parks",
  "Jogging & Cycling Track",
  "Indoor Games Room",
  "Multipurpose Hall",
  "Yoga & Meditation Deck",
  "Senior Citizen Seating Area",
  "Ample Visitor Parking",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center font-medium hover:shadow-xl transition"
              >
                {item}
              </div>
            ))}
          </div>

          {/* LOCATION */}
          <h3 className="text-2xl font-semibold mt-16 mb-8">
            Location Advantages
          </h3>

          <ul className="space-y-4 text-lg text-gray-800">
  <li>• 5 minutes from Kanakapura Metro Station</li>
  <li>• 10 minutes from NICE Road Junction</li>
  <li>• 15 minutes from major IT hubs</li>
  <li>• Close proximity to reputed schools & colleges</li>
  <li>• Near Apollo & Fortis Hospitals</li>
  <li>• Shopping malls, supermarkets & restaurants nearby</li>
  <li>• Excellent connectivity to Outer Ring Road</li>
  <li>• Rapidly developing residential corridor</li>
</ul>

        </div>

        {/* RIGHT SIDEBAR */}
        <div className="bg-white rounded-2xl shadow-xl p-8 h-fit sticky top-28">
          <h3 className="text-2xl font-bold mb-6">
            Enquire Now
          </h3>

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />

          <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition">
            Submit Enquiry
          </button>
        </div>

      </section>

      {/* MORE PROJECTS SECTION */}
      <section className="bg-white py-24">
        <div className="max-w-[1400px] mx-auto px-8">

          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            More Projects You May Like
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

            {[
              {
                title: "Lodha Amara",
                location: "Thane, Mumbai",
                price: "₹75 Lacs - 1.5 Cr+",
                image:
                  "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Godrej Urban Park",
                location: "Chandivali, Mumbai",
                price: "₹1 Cr - 2.45 Cr+",
                image:
                  "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Sobha Dream Acres",
                location: "Whitefield, Bangalore",
                price: "₹1.3 Cr - 2.7 Cr+",
                image:
                  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Prestige Lakeside Habitat",
                location: "Bangalore",
                price: "₹85 Lacs - 2.5 Cr+",
                image:
                  "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop",
              },
            ].map((project, index) => (
              <Link key={index} href="#">
                <div className="group cursor-pointer bg-gray-50 rounded-2xl shadow-md overflow-hidden 
                                transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

                  <div className="relative h-56 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">
                      {project.title}
                    </h3>

                    <p className="text-sm text-gray-600 mt-1">
                      {project.location}
                    </p>

                    <p className="text-md font-semibold text-gray-900 mt-3">
                      {project.price}
                    </p>

                    <button className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 
                                       text-white py-2 rounded-lg font-medium transition">
                      View Details
                    </button>
                  </div>

                </div>
              </Link>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}