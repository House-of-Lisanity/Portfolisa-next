import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "eddy-out",
    title: "Eddy Out",
    description:
      "A full-stack river trip planner that helps users organize float plans, gear lists, meals, and crew assignments. Built with a React/TypeScript frontend and MongoDB backend, the app supports dynamic trip creation and user-specific dashboards.",
    stack: ["React", "TypeScript", "MongoDB", "Node.js", "custom CSS"],
    imageUrl: "/eddyout.png",
    repoUrl: "https://github.com/eddyout-app/eddyout-stage.git",
    liveUrl: "https://eddyout.onrender.com/",
    featured: false,
  },
  {
    slug: "tracklicant",
    title: "Tracklicant",
    description:
      "A job search organizer for neurodivergent users with resume parsing, job tracking, note taking, and application history. The app uses a modular Next.js frontend and GraphQL API to keep everything efficient, accessible, and private.",
    stack: ["Next.js", "TypeScript", "GraphQL", "MongoDB", "SCSS Modules"],
    videoUrl:
      "https://res.cloudinary.com/houseoflisanity/video/upload/tracklicant_demo_n3uqq6.mp4",
    repoUrl: "https://github.com/House-of-Lisanity/Tracklicant.git",
    liveUrl: "https://tracklicant.com/",
    featured: true,
  },
  {
    slug: "higher-being",
    title: "Higher Being",
    description:
      "A wellness coaching platform where clients track progress, view assigned resources, and communicate with their coach. Built with React and SCSS on the frontend and a fully custom GraphQL backend using MongoDB and JWT-based auth.",
    stack: ["React", "TypeScript", "GraphQL", "MongoDB", "Tailwind CSS"],
    videoUrl:
      "https://res.cloudinary.com/houseoflisanity/video/upload/Higher_Being_Demo_jy0kne.mp4",
    repoUrl: "https://github.com/House-of-Lisanity/HigherBeing.git",
    liveUrl: "https://higherbeing.online/",
    featured: true,
  },
  {
    slug: "farmers-market-vendors",
    title: "Farmer's Market Vendors Framework",
    description:
      "A reusable site template for independent vendors, featuring a product carousel, calendar of events, photo gallery, and contact form. Built with maintainability in mind, allowing easy customization through a shared framework.",
    stack: ["Next.js", "TypeScript", "MongoDB", "SCSS", "Cloudinary"],
    // imageUrl: "/weatherapp.png",
    repoUrl: "https://github.com/House-of-Lisanity/FarmersMarketVendors.git",
    // liveUrl: "https://farmers-market-vendors.vercel.app/",
    featured: false,
  },
];
