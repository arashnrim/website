interface Technology {
  friendlyName: string;
  iconName: string;
}

interface Project {
  name: string;
  githubLink?: string;
  websiteLink?: string;
  tech?: Technology[];
  description: string;
  largeTile: boolean;
  year?: number;
  image?: any;
  backgroundColor?: string;
}

import beacon from "@images/works/beacon.png";
import commute from "@images/works/commute.png";
import feducia from "@images/works/feducia.png";
import simplyWords from "@images/works/simplywords.png";
import tp from "@images/works/tp.png";

const projects: Project[] = [
  {
    name: "Nusantara",
    githubLink: "https://github.com/arashnrim/homelab",
    websiteLink: "https://garden.arash.codes/projects/homelabbing",
    tech: [
      { friendlyName: "Docker", iconName: "simple-icons:docker" },
      { friendlyName: "Tailscale", iconName: "simple-icons:tailscale" },
      { friendlyName: "Git", iconName: "simple-icons:git" },
      { friendlyName: "Cloudflare", iconName: "simple-icons:cloudflare" },
    ],
    description:
      "My personal home lab to explore self-hosted services, infrastructure management, and more.",
    largeTile: true,
    year: 2025,
  },
  {
    name: "Pip",
    websiteLink: "https://garden.arash.codes/projects/pip",
    tech: [
      { friendlyName: "Hermes Agent", iconName: "selfhst:hermes-agent-light" },
      { friendlyName: "n8n", iconName: "simple-icons:n8n" },
      { friendlyName: "OpenAI", iconName: "simple-icons:openai" },
      { friendlyName: "Claude", iconName: "simple-icons:claude" },
    ],
    description: "An agentic system that helps me with tasks and work.",
    largeTile: false,
    year: 2026,
    backgroundColor: "#B6BEC7",
  },
  {
    name: "Chronos",
    githubLink: "https://github.com/arashnrim/chronos",
    tech: [
      {
        friendlyName: "Google Calendar",
        iconName: "simple-icons:googlecalendar",
      },
      { friendlyName: "Astro", iconName: "simple-icons:astro" },
      { friendlyName: "React", iconName: "simple-icons:react" },
    ],
    description:
      "A shared calendar tool that displays availability info at a glance.",
    largeTile: false,
    year: 2026,
    backgroundColor: "#EDA623",
  },
  {
    name: "Beacon",
    githubLink: "https://github.com/pikanotjx/sutdwasdoftime",
    websiteLink: "https://devpost.com/software/beacon-42m7ih",
    tech: [
      { friendlyName: "Python", iconName: "simple-icons:python" },
      {
        friendlyName: "Google Cloud Platform",
        iconName: "simple-icons:googlecloud",
      },
      { friendlyName: "ESP32", iconName: "simple-icons:espressif" },
      { friendlyName: "Arduino", iconName: "simple-icons:arduino" },
    ],
    description:
      "An automated IOT system for people with disabilities to adjust impediments in their environment to their needs.",
    largeTile: false,
    year: 2023,
    image: beacon,
    backgroundColor: "#F3BC2B",
  },
  {
    name: "Commute",
    githubLink: "https://github.com/arashnrim/commute",
    tech: [
      { friendlyName: "TypeScript", iconName: "simple-icons:typescript" },
      { friendlyName: "Telegraf", iconName: "simple-icons:telegram" },
      { friendlyName: "Railway", iconName: "simple-icons:railway" },
    ],
    description:
      "A Telegram bot that helps you find the best public route to your destination.",
    largeTile: false,
    year: 2022,
    image: commute,
    backgroundColor: "#005DFF",
  },
  {
    name: "SimplyWords",
    githubLink: "https://github.com/SimplyWordsTeam/SimplyWords",
    tech: [
      { friendlyName: "Java", iconName: "devicon-plain:java" },
      { friendlyName: "Android", iconName: "simple-icons:android" },
      { friendlyName: "OpenAI GPT", iconName: "simple-icons:openai" },
    ],
    description:
      "An Android app for senior Singaporeans to understand content in digital services better.",
    largeTile: true,
    year: 2023,
    image: simplyWords,
    backgroundColor: "#17322A",
  },
  {
    name: "tp",
    githubLink: "https://github.com/arashnrim/tp",
    tech: [{ friendlyName: "Go", iconName: "simple-icons:go" }],
    description:
      "A CLI tool that lets you teleport anywhere and run commands in an instant.",
    largeTile: true,
    year: 2022,
    image: tp,
  },
  {
    name: "Listé",
    githubLink: "https://github.com/arashnrim/liste",
    tech: [
      { friendlyName: "Swift", iconName: "simple-icons:swift" },
      { friendlyName: "Firebase", iconName: "simple-icons:firebase" },
    ],
    description: "An open-sourced to-do list app made for everyone.",
    largeTile: false,
    year: 2019,
    backgroundColor: "#FF2600",
  },
  {
    name: "feducia",
    githubLink: "https://github.com/arashnrim/feducia",
    websiteLink: "https://devpost.com/software/feducia",
    tech: [
      { friendlyName: "Next.js", iconName: "simple-icons:nextdotjs" },
      { friendlyName: "Tailwind CSS", iconName: "simple-icons:tailwindcss" },
      { friendlyName: "Express", iconName: "simple-icons:express" },
      { friendlyName: "Solidity", iconName: "simple-icons:solidity" },
      { friendlyName: "Vercel", iconName: "simple-icons:vercel" },
      { friendlyName: "Railway", iconName: "simple-icons:railway" },
    ],
    description:
      "A concept of what decentralised banking can look like with crypto.",
    largeTile: false,
    year: 2022,
    image: feducia,
    backgroundColor: "#1D63DD",
  },
];

export default projects;
export type { Project, Technology };
