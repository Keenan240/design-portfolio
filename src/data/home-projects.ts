import { projects, type Project } from "@/data/projects";

export interface HomeProject {
  project: Project;
  name: string;
  status: string;
  /** One-liner and colours for the pill that replaces the cursor on hover. */
  pill: { text: string; background: string; color: string };
}

function findProject(id: string): Project {
  const project = projects.find((p) => p.id === id);
  if (!project) throw new Error(`Unknown home project: ${id}`);
  return project;
}

/** Home grid, in display order. */
export const homeProjects: HomeProject[] = [
  {
    project: findProject("scotiabank-unreleased-feature"),
    name: "Scotiabank",
    status: "Releasing 2027",
    pill: {
      text: "Location-based Security",
      background: "#ED111B",
      color: "#FFFFFF",
    },
  },
  {
    project: findProject("trax"),
    name: "Trax",
    status: "Concept 2026",
    pill: {
      text: "Faster building code search",
      background: "#CBE271",
      color: "#1A1A1A",
    },
  },
  {
    project: findProject("trevo"),
    name: "Trevo",
    status: "Concept 2026",
    pill: {
      text: "Group travel made simple",
      background: "#3B7DB5",
      color: "#FFFFFF",
    },
  },
  {
    project: findProject("badgein"),
    name: "BadgeIn",
    status: "Shipped 2026",
    pill: {
      text: "Print-ready event badges",
      background: "#2563EB",
      color: "#FFFFFF",
    },
  },
  {
    project: findProject("nucleus"),
    name: "Nucleus",
    status: "Launched 2025",
    pill: {
      text: "Less organizing, more studying",
      background: "#8338EC",
      color: "#FFFFFF",
    },
  },
];
