export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  imageUrl?: string;
  videoUrl?: string;
  repoUrl?: string;
  liveUrl?: string;
  featured: boolean;
};
