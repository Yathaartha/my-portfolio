import type { ReactNode } from "react";
import { createElement } from "react";

import archivesIcon from "../../assets/icons/Icon_Archive.webp";
import skillTreeIcon from "../../assets/icons/Icon_Battle_Pass.webp";
import projectsIcon from "../../assets/icons/Icon_Events.webp";
import feedbackIcon from "../../assets/icons/Icon_Feedback.webp";
import questsIcon from "../../assets/icons/Icon_Quests.webp";
import resumeIcon from "../../assets/icons/Icon_Version_Highlights.webp";
import hobbiesIcon from "../../assets/icons/Icon_Wish.webp";

const img = (props: { src: string; alt: string }) =>
  createElement("img", props);

export const sidebarCardIcons: Record<string, ReactNode> = {
  resume: img({ src: resumeIcon, alt: "resume" }),
  projects: img({ src: projectsIcon, alt: "projects" }),
  skillTree: img({ src: skillTreeIcon, alt: "skill tree" }),
  quests: img({ src: questsIcon, alt: "quests" }),
  archives: img({ src: archivesIcon, alt: "archives" }),
  hobbies: img({ src: hobbiesIcon, alt: "hobbies" }),
  feedback: img({ src: feedbackIcon, alt: "feedback" }),
};

/** Cards navigate to `path`; the resume card has none and opens the modal */
export const SIDEBAR_CARDS: { text: string; iconKey: string; path?: string }[] = [
  { text: "Resume", iconKey: "resume" },
  { text: "Projects", iconKey: "projects", path: "/projects" },
  { text: "Skill Tree", iconKey: "skillTree", path: "/skill-tree" },
  { text: "Quests", iconKey: "quests", path: "/about" },
  { text: "Archives", iconKey: "archives", path: "/projects?category=archives" },
  { text: "Hobbies", iconKey: "hobbies", path: "/hobbies" },
  { text: "Feedback", iconKey: "feedback", path: "/contact" },
];
