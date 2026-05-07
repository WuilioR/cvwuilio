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
      <footer className="py-12 text-center text-sm text-[#5f6368]/60">
        <p className="font-medium">© {new Date().getFullYear()} Wuilio Rivero. Built with Next.js</p>
      </footer>
    </main>
  );
}
