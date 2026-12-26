import ProjectCard from "@/components/ProjectCard";
import { homeProjects } from "@/data/home-projects";

export default function Home() {
  return (
    <section
      aria-label="Projects"
      className="grid gap-x-[25px] gap-y-[25px] lg:grid-cols-2"
    >
      {homeProjects.map((item) => (
        <ProjectCard key={item.project.id} item={item} />
      ))}
    </section>
  );
}
