import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { SkillsGrid } from "@/components/SkillsGrid";
import { About } from "@/components/About";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SkillsGrid />
        <About />
      </main>
      <Footer />
    </>
  );
}
