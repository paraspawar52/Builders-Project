"use client";

import ProjectCard from "./ProjectCard";

export default function HighlightedProjects() {
  return (
    <section
   className="
    relative bg-white mt-[720px] md:mt-80
  py-12 px-4
  "
>
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <h2
          className="
            text-xl sm:text-2xl md:text-3xl 
            font-bold text-gray-800 
            mb-10 sm:mb-12 md:mb-14
             sm:text-left
          "
        >
          Highlighted Projects
        </h2>

        {/* Grid Layout */}
        <div
          className="
            grid 
            grid-cols-1 
            sm:grid-cols-2 
            md:grid-cols-3 
            lg:grid-cols-4 
            gap-6 sm:gap-8 md:gap-10
          "
        >

          {/* ---- Your ProjectCards remain same ---- */}

          <ProjectCard
            image="https://images.unsplash.com/photo-1600585152220-90363fe7e115?q=80&w=1200&auto=format&fit=crop"
            builder="Prestige"
            title="Prestige Lakeside Habitat"
            location="Bangalore"
            price="₹85 Lacs - 2.5 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop"
            builder="Sobha"
            title="Sobha Dream Acres"
            location="Whitefield, Bangalore"
            price="₹1.3 Cr - 2.7 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600573472550-8090b5e0745e?q=80&w=1200&auto=format&fit=crop"
            builder="Shapoorji Pallonji"
            title="Puralivians"
            location="Whitefield, Bangalore"
            price="₹1.1 Cr - 2.96 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600047508788-786fda83c6c4?q=80&w=1200&auto=format&fit=crop"
            builder="Puravankara"
            title="Prestige Dreams"
            location="Dargalora, Bangalore"
            price="₹1.6 Lacs - 2.29 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1599423300746-b62533397364?q=80&w=1200&auto=format&fit=crop"
            builder="Purva Tivoli Hills"
            title="Purva Tivoli Hills"
            location="Devanahalli, Bangalore"
            price="₹1.1 Cr - 2.96 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?q=80&w=1200&auto=format&fit=crop"
            builder="Godrej Properties"
            title="Godrej Urban Park"
            location="Chandivali, Mumbai"
            price="₹1 Cr - 2.45 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop"
            builder="Brigade Group"
            title="Brigade Cornerstone"
            location="Yelahanka, Bangalore"
            price="₹90 Lacs - 1.8 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=1200&auto=format&fit=crop"
            builder="Lodha Group"
            title="Lodha Amara"
            location="Thane, Mumbai"
            price="₹75 Lacs - 1.5 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600047509358-9dc75507daeb?q=80&w=1200&auto=format&fit=crop"
            builder="Mahindra Lifespaces"
            title="Mahindra Eden"
            location="Kanakapura Road, Bangalore"
            price="₹80 Lacs - 2 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600585154206-6b03a9f5e37f?q=80&w=1200&auto=format&fit=crop"
            builder="TVS Emerald"
            title="TVS Emerald Green Acres"
            location="Chennai"
            price="₹70 Lacs - 1.9 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?q=80&w=1200&auto=format&fit=crop"
            builder="Assetz Property"
            title="Assetz Marq"
            location="Whitefield, Bangalore"
            price="₹95 Lacs - 2.3 Cr+"
          />

          <ProjectCard
            image="https://images.unsplash.com/photo-1600566752355-35792bedcfea?q=80&w=1200&auto=format&fit=crop"
            builder="Kolte Patil"
            title="Kolte Patil Life Republic"
            location="Pune"
            price="₹65 Lacs - 1.6 Cr+"
          />

        </div>

        <p
          className="
            text-sm sm:text-base md:text-lg 
            text-gray-700 
            mt-14 sm:mt-16 
            text-center 
            font-semibold
          "
        >
          * Listings are based on available information. Featured listings are promoted.
        </p>

      </div>
    </section>
  );
}