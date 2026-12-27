import { projects, type Project } from "@/data/projects";

export type HomeCardMedia =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster: string };

export interface HomeProject {
  project: Project;
  name: string;
  status: string;
  /** One-liner and colours for the pill that replaces the cursor on hover. */
  pill: { text: string; background: string; color: string };
  /** Card artwork. Cards without any show a grey placeholder. */
  media?: HomeCardMedia;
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
      background: "#E5626A",
      color: "#FFFFFF",
    },
    media: { type: "image", src: "/home/scotia.jpg" },
  },
  {
    project: findProject("trax"),
    name: "Trax",
    status: "Concept 2026",
    pill: {
      text: "Faster building code search",
      background: "#789A1F",
      color: "#FFFFFF",
    },
    media: { type: "image", src: "/home/trax.jpg" },
  },
  {
    project: findProject("trevo"),
    name: "Trevo",
    status: "Concept 2026",
    pill: {
      text: "Coming soon",
      background: "#3F93CC",
      color: "#FFFFFF",
    },
    media: {
      type: "video",
      src: "/home/trevo.mp4",
      poster: "/home/trevo.jpg",
    },
  },
  {
    project: findProject("badgein"),
    name: "BadgeIn",
    status: "Shipped 2026",
    pill: {
      text: "Open link",
      background: "#5F86E8",
      color: "#FFFFFF",
    },
    media: { type: "image", src: "/home/badgein.jpg" },
  },
  {
    project: findProject("nucleus"),
    name: "Nucleus",
    status: "Launched 2025",
    pill: {
      text: "Less organizing, more studying",
      background: "#9F78E6",
      color: "#FFFFFF",
    },
    media: {
      type: "video",
      src: "/home/nucleus.mp4",
      poster: "/home/nucleus.jpg",
    },
  },
];
