import { projects, type Project } from "@/data/projects";

export type HomeCardMedia =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster: string }
  /** Logo over a background, crossfading to a second image on hover. */
  | { type: "logo"; background: string; logo: string; hover: string };

export interface HomeProject {
  project: Project;
  name: string;
  status: string;
  /** One-liner and colours for the pill that replaces the cursor on hover. */
  pill: { text: string; background: string; color: string };
  media: HomeCardMedia;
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
    media: {
      type: "logo",
      background: "/home/scotia-background.jpg",
      logo: "/home/flying-s.svg",
      hover: "/home/scotia-popup.jpg",
    },
  },
  {
    project: findProject("trax"),
    name: "Trax",
    status: "Concept 2026",
    pill: {
      text: "Faster building code search",
      background: "#CBE271",
      color: "#1E1E1E",
    },
    media: { type: "image", src: "/projects/trax-home.png" },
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
    media: {
      type: "video",
      src: "/projects/trevo-card.mp4",
      poster: "/projects/trevo-card.jpg",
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
    media: { type: "image", src: "/projects/badgein-home.png" },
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
    media: {
      type: "video",
      src: "/projects/nucleus-card.mp4",
      poster: "/projects/nucleus-card.jpg",
    },
  },
];
