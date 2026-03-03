"use client";

import BuilderCard from "./BuilderCard";

export default function BuildersSection() {
  return (
    <div className="
        relative
        w-full
        -mt-40
        px-4 sm:px-6 md:px-8
        z-30
      "
    >
      <div
        className="
          max-w-[1200px]
          mx-auto
          bg-white
          rounded-2xl
          shadow-2xl
          p-5 sm:p-6 md:p-8
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          gap-6 sm:gap-8
        "
      >
        <BuilderCard name="Prestige" totalProjects="120+" />
        <BuilderCard name="TATA Housing" totalProjects="200+" />
        <BuilderCard name="Sobha" totalProjects="330+" />
      </div>
    </div>
  );
}