import { projects, type Project } from "@/data/projects";

export type HomeCardMedia =
  /** White logo over a background image. */
  | { type: "logo"; background: string; logo: string }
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
      background: "#D0343C",
      color: "#FFFFFF",
    },
    media: {
      type: "logo",
      background: "/home/scotia-background.jpg",
      logo: "/home/flying-s.svg",
    },
  },
  {
    project: findProject("trax"),
    name: "Trax",
    status: "Concept 2026",
    pill: {
      text: "Faster building code search",
      background: "#CFE86B",
      color: "#2A2A2A",
    },
  },
  {
    project: findProject("trevo"),
    name: "Trevo",
    status: "Concept 2026",
    pill: {
      text: "Group travel made simple",
      background: "#2F7FB8",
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
      background: "#2F5FD0",
      color: "#FFFFFF",
    },
  },
  {
    project: findProject("nucleus"),
    name: "Nucleus",
    status: "Launched 2025",
    pill: {
      text: "Less organizing, more studying",
      background: "#7A4BD6",
      color: "#FFFFFF",
    },
    media: {
      type: "video",
      src: "/home/nucleus.mp4",
      poster: "/home/nucleus.jpg",
    },
  },
];
