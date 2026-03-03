import Hero from "./components/Hero";
import BuildersSection from "./components/BuildersSection";
import HighlightedProjects from "./components/HighlightedProjects";

export default function Home() {
  return (
    <>
      <section className="">
        <div className="">
          <Hero />

          {/* <div className="absolute inset-x-0 bottom-0 translate-y-1/2 z-30">
            <BuildersSection />
          </div> */}
        </div>
      </section>

      <HighlightedProjects />
    </>
  );
}