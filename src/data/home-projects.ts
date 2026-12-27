import { projects, type Project } from "@/data/projects";

/** The artwork's own size. The card takes its shape, so nothing is cropped. */
interface MediaSize {
  width: number;
  height: number;
}

export type HomeCardMedia = MediaSize &
  (
    | { type: "image"; src: string }
    | { type: "video"; src: string; poster: string }
  );

export interface HomeProject {
  project: Project;
  name: string;
  status: string;
  /** Replaces the status on devices that cannot hover, so never see the pill. */
  touchStatus?: string;
  /** Column on wide screens. Taller cards are split so the columns stagger. */
  column: "left" | "right";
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

/**
 * Home projects, in top-to-bottom order across both columns. A card can't sit
 * higher than the ones listed before it, so list them by where they start.
 */
export const homeProjects: HomeProject[] = [
  {
    project: findProject("scotiabank-unreleased-feature"),
    name: "Scotiabank",
    status: "Releasing 2027",
    column: "left",
    pill: {
      text: "Location-based Security",
      background: "#E5626A",
      color: "#FFFFFF",
    },
    media: {
      type: "image",
      src: "/home/scotia.jpg",
      width: 860,
      height: 550,
    },
  },
  {
    project: findProject("5for5"),
    name: "5For5",
    status: "Shipped 2026",
    column: "right",
    pill: {
      text: "Open link",
      background: "#4C9A66",
      color: "#FFFFFF",
    },
    media: {
      type: "image",
      src: "/home/5for5.jpg",
      width: 860,
      height: 550,
    },
  },
  {
    project: findProject("trevo"),
    name: "Trevo",
    status: "Concept 2026",
    touchStatus: "Coming soon",
    column: "right",
    pill: {
      text: "Coming soon",
      background: "#3F93CC",
      color: "#FFFFFF",
    },
    media: {
      type: "video",
      src: "/home/trevo.mp4",
      poster: "/home/trevo.jpg",
      width: 860,
      height: 700,
    },
  },
  {
    project: findProject("wealthsimple-live-reports"),
    name: "Wealthsimple Live Reports",
    status: "Concept 2026",
    column: "left",
    pill: {
      text: "Stock research without the hype",
      background: "#333333",
      color: "#FFFFFF",
    },
    media: {
      type: "video",
      src: "/home/wealthsimple.mp4",
      poster: "/home/wealthsimple.jpg",
      width: 860,
      height: 550,
    },
  },
  {
    project: findProject("trax"),
    name: "Trax",
    status: "Concept 2026",
    column: "left",
    pill: {
      text: "Faster building code search",
      background: "#789A1F",
      color: "#FFFFFF",
    },
    media: {
      type: "image",
      src: "/home/trax.jpg",
      width: 860,
      height: 550,
    },
  },
  {
    project: findProject("badgein"),
    name: "BadgeIn",
    status: "Shipped 2026",
    column: "right",
    pill: {
      text: "Open link",
      background: "#5F86E8",
      color: "#FFFFFF",
    },
    media: {
      type: "image",
      src: "/home/badgein.jpg",
      width: 860,
      height: 550,
    },
  },
  {
    project: findProject("nucleus"),
    name: "Nucleus",
    status: "Launched 2025",
    column: "left",
    pill: {
      text: "Less organizing, more studying",
      background: "#9F78E6",
      color: "#FFFFFF",
    },
    media: {
      type: "video",
      src: "/home/nucleus.mp4",
      poster: "/home/nucleus.jpg",
      width: 860,
      height: 700,
    },
  },
];
