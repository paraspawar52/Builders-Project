"use client";

import Image from "next/image";
import Link from "next/link";

export default function BuilderDetails() {
  return (
    <div className="bg-gray-100 text-gray-900">

      {/* HERO SECTION */}
      <section className="relative w-full h-[65vh]">
        <Image
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1600&auto=format&fit=crop"
          alt="Prestige Group"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/70 flex items-end">
          <div className="max-w-[1400px] mx-auto px-8 pb-12 text-white">
            <h1 className="text-4xl md:text-6xl font-bold">
              Prestige Group
            </h1>
            <p className="mt-3 text-xl text-gray-200">
              Building Landmark Developments Across India Since 1986
            </p>
            <p className="mt-3 text-yellow-400 text-lg font-semibold">
              285+ Completed Projects • 35+ Years Experience
            </p>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-[1400px] mx-auto px-8 py-20 grid grid-cols-1 lg:grid-cols-3 gap-16">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2">

          {/* ABOUT */}
          <h2 className="text-3xl font-bold mb-6">
            About Prestige Group
          </h2>

         <p className="text-lg leading-8 text-gray-800 mb-6">
  Prestige Group is one of India’s most respected and diversified real estate
  developers, widely recognized for delivering iconic residential,
  commercial, retail, and hospitality landmarks across major metropolitan cities.
  Established in 1986, the group has consistently set industry benchmarks in
  innovation, engineering excellence, architectural brilliance, and timely
  project delivery.
</p>

          <p className="text-lg leading-8 text-gray-800 mb-6">
  Over the past three decades, Prestige Group has successfully transformed
  urban skylines through thoughtfully planned developments that combine
  functionality, luxury, sustainability, and long-term value creation.
  Every project reflects meticulous planning, premium construction materials,
  and world-class amenities designed to elevate modern urban living standards.
</p>

<p className="text-lg leading-8 text-gray-800 mb-6">
  With developments across Bangalore, Mumbai, Hyderabad, Chennai, Pune,
  Kochi, and Delhi NCR, the group has developed integrated townships,
  high-rise luxury apartments, villas, commercial IT parks, shopping malls,
  mixed-use developments, and large-scale infrastructure projects that
  redefine lifestyle and workspace experiences.
</p>


<p className="text-lg leading-8 text-gray-800 mb-12">
  Prestige Group remains committed to sustainability through green building
  practices, energy-efficient designs, rainwater harvesting systems,
  eco-conscious planning, and responsible construction methods. Their
  customer-first philosophy ensures transparency, quality assurance,
  and long-term trust among homeowners and investors alike.
</p>
          {/* STATS GRID */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-16">
            {[
              { number: "285+", label: "Completed Projects" },
              { number: "150+", label: "Ongoing Projects" },
              { number: "12", label: "Cities Presence" },
              { number: "170M+", label: "Sq.ft Developed" },
              { number: "40+", label: "Industry Awards" },
              { number: "35+", label: "Years Experience" },
              { number: "320+", label: "Completed Projects Across India" },
{ number: "180+", label: "Ongoing Residential & Commercial Projects" },
{ number: "15+", label: "Cities with Active Developments" },
{ number: "200M+", label: "Sq.ft of Developed & Under Development Area" },
{ number: "60+", label: "National & International Awards" },
{ number: "38+", label: "Years of Industry Leadership" },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md text-center"
              >
                <p className="text-2xl font-bold text-blue-600">
                  {item.number}
                </p>
                <p className="text-gray-600 mt-2">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* WHY CHOOSE */}
          <h3 className="text-2xl font-semibold mb-8">
            Why Choose Prestige Group
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {[
              "Timely Project Delivery",
              "RERA Approved Developments",
              "Premium Construction Quality",
              "Transparent Documentation",
              "High ROI & Appreciation",
              "Customer-Centric Approach",
              "Timely Project Delivery with Proven Track Record",
  "RERA Approved and Legally Compliant Developments",
  "Premium Construction Standards & Engineering Excellence",
  "Transparent Documentation & Ethical Business Practices",
  "High ROI & Strong Capital Appreciation Potential",
  "Customer-Centric Approach with Dedicated Support Teams",
  "Sustainable & Eco-Friendly Building Practices",
  "Prime Locations with Excellent Connectivity",
  "Modern Architecture & Luxury Amenities",
  "Strong Brand Reputation Backed by Decades of Trust",
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition"
              >
                {item}
              </div>
            ))}
          </div>

          {/* ONGOING PROJECTS */}
          <h3 className="text-2xl font-semibold mb-10">
            Ongoing Projects
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-20">
            {[ 
              {
                title: "Prestige Lakeside Habitat",
                location: "Bangalore",
                price: "₹85 Lacs - 2.5 Cr+",
                image:
                  "https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Prestige Falcon City",
                location: "Bangalore",
                price: "₹1.1 Cr - 3 Cr+",
                image:
                  "https://images.unsplash.com/photo-1600047508788-786fda83c6c4?q=80&w=1200&auto=format&fit=crop",
              },

              {
  title: "Prestige City",
  location: "Sarjapur, Bangalore",
  price: "₹90 Lacs - 4 Cr+",
  image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=1200&auto=format&fit=crop",
},
{
  title: "Prestige Waterford",
  location: "Whitefield, Bangalore",
  price: "₹1.4 Cr - 3.8 Cr+",
  image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
},
{
  title: "Prestige Park Grove",
  location: "Electronic City, Bangalore",
  price: "₹75 Lacs - 2.2 Cr+",
  image: "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?q=80&w=1200&auto=format&fit=crop",
},
            ].map((project, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl shadow-md overflow-hidden 
                           hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="p-5">
                  <h4 className="text-lg font-semibold text-gray-800 group-hover:text-blue-600 transition">
                    {project.title}
                  </h4>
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
            ))}
          </div>

          {/* COMPLETED PROJECTS */}
          <h3 className="text-2xl font-semibold mb-10">
            Completed Landmark Projects
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10 mb-20">
            {[
              {
                title: "Prestige Shantiniketan",
                location: "Whitefield, Bangalore",
                price: "Integrated Township",
                image:
                  "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=1200&auto=format&fit=crop",
              },
              {
                title: "Prestige Tech Park",
                location: "Marathahalli, Bangalore",
                price: "Commercial IT Park",
                image:
                  "https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop",
              },
              {
  title: "Prestige Golfshire",
  location: "Nandi Hills, Bangalore",
  price: "Ultra Luxury Villas",
  image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
},
{
  title: "Prestige Forum Mall",
  location: "Koramangala, Bangalore",
  price: "Retail & Commercial Landmark",
  image: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1200&auto=format&fit=crop",
},
            ].map((project, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-md overflow-hidden">
                <div className="relative h-56 w-full">
                  <Image src={project.image} alt={project.title} fill className="object-cover" />
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-semibold text-gray-800">
                    {project.title}
                  </h4>
                  <p className="text-sm text-gray-600 mt-1">
                    {project.location}
                  </p>
                  <p className="text-md font-semibold text-gray-900 mt-3">
                    {project.price}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* VISION & MISSION */}
          <h3 className="text-2xl font-semibold mb-8">
            Vision & Mission
          </h3>

          <div className="bg-white rounded-2xl shadow-lg p-10 mb-20 space-y-8">
            <div>
              <h4 className="text-xl font-semibold text-blue-600 mb-3">
                Our Vision
              </h4>
             <p className="text-lg text-gray-700 leading-8">
  To be India’s most admired real estate brand by delivering innovative,
  sustainable, and future-ready developments that redefine urban living
  and commercial excellence. Prestige Group envisions building integrated
  communities that enhance quality of life while maintaining environmental
  responsibility and architectural distinction.
</p>
            </div>

            <div>
              <h4 className="text-xl font-semibold text-blue-600 mb-3">
                Our Mission
              </h4>
              <p className="text-lg text-gray-700 leading-8">
  To consistently deliver world-class residential, commercial, and retail
  developments through superior planning, premium construction quality,
  cutting-edge engineering practices, and transparent customer engagement.
  The company aims to create long-term value for homeowners, investors,
  stakeholders, and communities.
</p>
            </div>
          </div>

          {/* TESTIMONIALS */}
          <h3 className="text-2xl font-semibold mb-8">
            What Homebuyers Say
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
            {[
  {
    name: "Rahul Sharma",
    text: "Prestige delivered our dream home on time with exceptional quality and seamless documentation support.",
  },
  {
    name: "Ananya Mehta",
    text: "Excellent construction standards and world-class amenities. The buying experience was transparent and smooth.",
  },
  {
    name: "Vikram Rao",
    text: "The attention to detail and premium finish in our apartment exceeded expectations. Highly professional team.",
  },
  {
    name: "Sneha Kapoor",
    text: "Prestige projects are located in prime areas with excellent connectivity. Great long-term investment choice.",
  },
  {
    name: "Arjun Nair",
    text: "From booking to possession, the entire journey was managed efficiently. Strongly recommend Prestige Group.",
  },
  {
    name: "Priya Menon",
    text: "Quality construction, timely delivery, and impressive community planning make Prestige stand out.",
  },
].map((testimonial, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-md">
                <p className="text-gray-700 leading-7 mb-4">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-blue-600">
                  — {testimonial.name}
                </p>
              </div>
            ))}
          </div>

        </div>

        {/* RIGHT SIDEBAR FORM */}
        <div className="bg-white rounded-2xl shadow-xl p-8 h-fit sticky top-28">
          <h3 className="text-2xl font-bold mb-6">
            Contact Builder
          </h3>

          <input type="text" placeholder="Your Name"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-500" />

          <input type="email" placeholder="Your Email"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-4 focus:outline-none focus:ring-2 focus:ring-yellow-500" />

          <input type="tel" placeholder="Phone Number"
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-yellow-500" />

          <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold transition">
            Request Call Back
          </button>
        </div>

      </section>
    </div>
  );
}