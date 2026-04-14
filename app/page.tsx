import { Hero } from "@/widgets/hero";
import { Skills } from "@/widgets/skills";
import { FeaturedProjects } from "@/widgets/featured-projects";
import { OtherProjects } from "@/widgets/other-projects";
import { Contact } from "@/widgets/contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Skills />
      <FeaturedProjects />
      <OtherProjects />
      <Contact />
    </main>
  );
}
