export interface Project {
  title: string;
  summary: string;
  tech: string[];
  live?: string;
  repo?: string;
  image?: string;
  published: boolean;
}
export const projects: Project[] = [
  {
    title: "QueueLess",
    summary:
      "A full-stack appointment-booking SaaS platform that connects customers with businesses. Features include business discovery, online reservations, customer and business dashboards, service and schedule management, analytics, and real-time notifications. Built with secure database access and production-focused testing.",
    tech: [
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "TanStack Query",
      "Vitest",
      "Playwright",
    ],
    live: "https://queueless-dev.vercel.app/",
    repo: "https://github.com/Isko2003/queueless",
    image: "/queueless.png",
    published: true,
  },
  {
    title: "Internet Banking",
    summary:
      "A personal full-stack banking portal with screens for accounts, cards, transactions, transfers, payments, templates, analytics and notifications. It is not an official bank system.",
    tech: ["Angular", "TypeScript", "NestJS", "Prisma", "Chart.js"],
    live: "https://internet-banking-b.vercel.app/",
    repo: "https://github.com/Isko2003/internet-banking",
    published: true,
  },
  {
    title: "Cafe Finder",
    summary:
      "Shows the cafés nearest to your current location on a map, built for Baku with an Azerbaijani interface.",
    tech: ["Angular", "TypeScript", "NestJS"],
    live: "https://cafe-finder-c.vercel.app/",
    repo: "https://github.com/Isko2003/cafe-finder",
    image: "/cafe-finder.png",
    published: true,
  },
  {
    title: "Alievs Space",
    summary:
      "The website of a company offering websites, online stores, mobile apps and custom platforms.",
    tech: [],
    live: "https://www.alievsspace.com/",
    published: true,
  },
];
