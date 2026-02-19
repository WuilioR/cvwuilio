import Hero from "@/components/Hero";
import TechMarquee from "@/components/TechMarquee";
import ProjectsGrid from "@/components/ProjectsGrid";
import Navbar from "@/components/Navbar";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <div className="py-20">
        <TechMarquee />
      </div>
      <ProjectsGrid />
      <Contact />
    </main>
  );
}
