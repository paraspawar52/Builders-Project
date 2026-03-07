"use client";

import Image from "next/image";

export default function BuilderDetails() {
  return (
    <div className="bg-gray-100 text-gray-900">

      {/* HERO */}
      <section className="relative w-full h-[65vh]">
        <Image
          src="https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1600&auto=format&fit=crop"
          alt="Prestige Group"
          fill
          priority
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/70 flex items-end">
          <div className="max-w-[1400px] mx-auto px-6 pb-12 text-white">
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

      {/* TOP GRID SECTION */}
      <section className="max-w-[1400px] mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-3 gap-16">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2">

          {/* ABOUT */}
          <h2 className="text-3xl font-bold mb-6">
            About Prestige Group
          </h2>

          <p className="text-lg leading-8 mb-6">
            Over the years, Prestige Group has earned the trust of thousands of homeowners,
            investors, and corporate clients through its commitment to quality construction,
            transparent dealings, and customer-centric approach. The company focuses on
            creating thoughtfully designed developments that combine modern architecture,
            sustainable planning, and premium lifestyle amenities.


          </p>

          <p className="text-lg leading-8 mb-6">
            Established in 1986, the group has consistently set industry benchmarks
            in innovation, engineering excellence and timely project delivery.

            Prestige developments are known for their strategic locations, excellent
            connectivity to business districts, educational institutions, healthcare
            facilities, and entertainment hubs. Each project is carefully planned to offer
            maximum comfort, convenience, and long-term value to residents and investors.
          </p>

          <p className="text-lg leading-8 mb-12">
            With developments across Bangalore, Mumbai, Hyderabad, Chennai,
            Pune and Delhi NCR, Prestige continues to transform skylines
            with premium developments.
            The group has successfully delivered a wide range of developments including
            luxury apartments, high-rise residential towers, gated villa communities,
            commercial office spaces, IT parks, shopping malls, and integrated townships
            that redefine modern urban living.
          </p>
          <p className="text-lg leading-8 text-gray-800 mb-6">
            With a strong presence across multiple metropolitan cities, the company
            continues to expand its footprint through innovative real estate developments
            that cater to both luxury homebuyers and long-term property investors.
          </p>

          <p className="text-lg leading-8 text-gray-800 mb-12">
            Today, Prestige Group stands as one of the most admired real estate brands
            in India, known for its landmark developments, architectural excellence,
            and consistent delivery of world-class residential and commercial projects.
          </p>


          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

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
              { number: "200M+", label: "Sq.ft Under Development" },
              { number: "60+", label: "National & International Awards" },
              { number: "38+", label: "Years of Industry Leadership" },

              { number: "95K+", label: "Happy Homeowners" },
              { number: "85+", label: "Luxury Residential Projects" },
              { number: "45+", label: "Commercial Office Developments" },
              { number: "25+", label: "Integrated Townships" },
              { number: "30+", label: "Shopping Malls & Retail Spaces" },
              { number: "20+", label: "IT Parks & Tech Campuses" },

              { number: "120+", label: "Luxury Apartment Towers" },
              { number: "18+", label: "Premium Villa Communities" },
              { number: "50+", label: "Strategic Land Parcels" },
              { number: "10M+", label: "Trees & Green Landscapes Developed" },
              { number: "75+", label: "Strategic Business Partnerships" },
              { number: "100+", label: "Architecture & Design Collaborations" }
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

        </div>



        {/* SIDEBAR */}
        <div className="lg:col-span-1">

          <div className="sticky top-[8px] self-start space-y-8">

            {/* WHY CHOOSE */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border">

              <h3 className="text-xl font-semibold mb-4">
                Why Choose Prestige Group
              </h3>

              <ul className="space-y-2 text-sm">
                {[
                  "Timely Project Delivery",
                  "RERA Approved Developments",
                  "Premium Construction Quality",
                  "High ROI & Appreciation",
                  "Transparent Documentation",
                  "Prime Locations & Connectivity",
                  "Luxury Amenities",
                  "Strong Brand Reputation",
                ].map((item, index) => (

                  <li key={index} className="flex gap-2">
                    <span className="text-yellow-500">✔</span>
                    {item}
                  </li>

                ))}
              </ul>

            </div>

            {/* CONTACT FORM */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border">

              <h3 className="text-2xl font-bold mb-6">
                Contact Builder
              </h3>

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-4"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-4"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-6"
              />

              <button className="w-full bg-yellow-500 hover:bg-yellow-600 text-white py-3 rounded-lg font-semibold">
                Request Call Back
              </button>

            </div>

          </div>

        </div>

      </section>





      {/* FULL WIDTH CONTENT */}

      <section className="max-w-[1400px] mx-auto px-6 pb-24">

        {/* ONGOING PROJECTS */}

        <h3 className="text-2xl font-semibold mb-10">
          Ongoing Projects
        </h3>

        <div className="grid md:grid-cols-3 gap-10 mb-20">

{[

{
title: "Prestige Lakeside Habitat",
location: "Whitefield, Bangalore",
price: "₹85 Lacs - 2.5 Cr+",
image:
"https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Falcon City",
location: "Kanakapura Road, Bangalore",
price: "₹1.1 Cr - 3 Cr+",
image:
"https://images.unsplash.com/photo-1600047508788-786fda83c6c4?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige City",
location: "Sarjapur Road, Bangalore",
price: "₹90 Lacs - 4 Cr+",
image:
"https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Waterford",
location: "Whitefield, Bangalore",
price: "₹1.4 Cr - 3.8 Cr+",
image:
"https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Park Grove",
location: "Electronic City, Bangalore",
price: "₹75 Lacs - 2.2 Cr+",
image:
"https://images.unsplash.com/photo-1600047509358-9dc75507daeb?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Jindal City",
location: "Tumkur Road, Bangalore",
price: "₹95 Lacs - 2.6 Cr+",
image:
"https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Finsbury Park",
location: "Bagalur, Bangalore",
price: "₹65 Lacs - 1.9 Cr+",
image:
"https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Primrose Hills",
location: "Kanakapura Road, Bangalore",
price: "₹70 Lacs - 2.1 Cr+",
image:
"https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Glenbrook",
location: "Whitefield, Bangalore",
price: "₹1.3 Cr - 3.5 Cr+",
image:
"https://images.unsplash.com/photo-1600607687644-c7171b42498b?q=80&w=1200&auto=format&fit=crop",
},

{
title: "Prestige Serenity Shores",
location: "Varthur Road, Bangalore",
price: "₹1.5 Cr - 4.2 Cr+",
image:
"https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=1200&auto=format&fit=crop",
}

,

{
title: "Prestige Primrose Hills",
location: "Kanakapura Road, Bangalore",
price: "₹70 Lacs - 2.1 Cr+",
image:
"https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1200&auto=format&fit=crop",
}

,

{
title: "Prestige Primrose Hills",
location: "Kanakapura Road, Bangalore",
price: "₹70 Lacs - 2.1 Cr+",
image:
"https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1200&auto=format&fit=crop",
},

].map((project, index) => (

<div
key={index}
className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
>

<div className="relative h-56">

<Image
src={project.image}
alt={project.title}
fill
className="object-cover"
/>

</div>

<div className="p-6">

<h4 className="font-semibold text-lg">
{project.title}
</h4>

<p className="text-sm text-gray-600 mt-1">
{project.location}
</p>

<p className="mt-2 font-semibold">
{project.price}
</p>

<button className="mt-4 w-full bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg">
View Details
</button>

</div>

</div>

))}

</div>

        {/* TESTIMONIALS */}

        <h3 className="text-2xl font-semibold mb-8">
          What Homebuyers Say
        </h3>

        <div className="grid md:grid-cols-2 gap-10">

          {[
            {
              name: "Rahul Sharma",
              text: "Prestige delivered our dream home on time with exceptional quality.",
            },
            {
              name: "Ananya Mehta",
              text: "Excellent construction standards and world-class amenities.",
            },
            {
              name: "Vikram Rao",
              text: "The attention to detail exceeded expectations.",
            },
            {
              name: "Sneha Kapoor",
              text: "Prime locations and strong investment value.",
            },
          ].map((testimonial, index) => (

            <div key={index} className="bg-white p-8 rounded-2xl shadow-md">

              <p className="mb-4">
                "{testimonial.text}"
              </p>

              <p className="font-semibold text-blue-600">
                — {testimonial.name}
              </p>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}